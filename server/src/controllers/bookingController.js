import { v4 as uuid } from "uuid";
import dayjs from "dayjs";
import { Booking } from "../models/Booking.js";
import { Service } from "../models/Service.js";
import { Electrician } from "../models/Electrician.js";
import { User } from "../models/User.js";
import { Payment } from "../models/Payment.js";
import { Invoice } from "../models/Invoice.js";
import { catchAsync } from "../utils/catchAsync.js";
import { AppError } from "../utils/appError.js";
import { findNearestElectrician } from "../services/assignmentService.js";
import { calculatePricing } from "../services/pricingService.js";
import { pushTimelineEntry } from "../services/timelineService.js";

const bookingPopulate = [
  { path: "service" },
  { path: "user", select: "-password" },
  { path: "electrician", select: "-password" },
  { path: "invoice" }
];

export const createBooking = catchAsync(async (req, res) => {
  const service = await Service.findById(req.body.service);
  if (!service) throw new AppError("Service not found", 404);

  const pricing = calculatePricing({
    basePrice: service.price,
    urgency: req.body.urgency,
    couponCode: req.body.couponCode
  });

  const booking = await Booking.create({
    bookingId: `VOLT-${uuid().slice(0, 8).toUpperCase()}`,
    user: req.user._id,
    service: service._id,
    scheduledDate: req.body.scheduledDate,
    timeSlot: req.body.timeSlot,
    address: req.body.address,
    coordinates: req.body.coordinates,
    issueDescription: req.body.issueDescription,
    urgency: req.body.urgency,
    couponCode: req.body.couponCode,
    notes: req.body.notes,
    paymentMethod: req.body.paymentMethod,
    pricing,
    timeline: [
      {
        status: "Pending Payment",
        label: "Booking created and awaiting payment",
        timestamp: new Date()
      }
    ]
  });

  const assignment = await findNearestElectrician({
    serviceName: service.name,
    coordinates: req.body.coordinates
  });

  if (assignment) {
    booking.electrician = assignment.electrician._id;
    booking.distanceKm = assignment.distanceKm;
    booking.etaMinutes = assignment.etaMinutes;
    if (req.body.paymentMethod === "Cash") {
      booking.status = "Technician Assigned";
      pushTimelineEntry(booking, "Booking Confirmed", "Cash booking confirmed");
      pushTimelineEntry(booking, "Technician Assigned", "Nearest electrician assigned");
    }
    await booking.save();

    assignment.electrician.assignedJobs.push(booking._id);
    assignment.electrician.currentWorkload += 1;
    await assignment.electrician.save();
  } else if (req.body.paymentMethod === "Cash") {
    booking.status = "Booking Confirmed";
    pushTimelineEntry(booking, "Booking Confirmed", "Booking confirmed, searching technician");
    await booking.save();
  }

  const payment = await Payment.create({
    booking: booking._id,
    user: req.user._id,
    amount: pricing.total,
    method: req.body.paymentMethod,
    status: "Pending",
    upiId: process.env.MERCHANT_UPI_ID || "voltfix@upi"
  });

  const populated = await Booking.findById(booking._id).populate(bookingPopulate);
  res.status(201).json({ success: true, data: { booking: populated, payment } });
});

export const getMyBookings = catchAsync(async (req, res) => {
  const filter =
    req.user.role === "electrician"
      ? { electrician: req.user._id }
      : req.user.role === "admin"
        ? {}
        : { user: req.user._id };

  const bookings = await Booking.find(filter)
    .populate(bookingPopulate)
    .sort({ createdAt: -1 })
    .lean();
  res.json({ success: true, data: bookings });
});

export const getBookingById = catchAsync(async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate(bookingPopulate).lean();
  if (!booking) throw new AppError("Booking not found", 404);
  res.json({ success: true, data: booking });
});

export const updateBookingStatus = catchAsync(async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate("electrician");
  if (!booking) throw new AppError("Booking not found", 404);

  booking.status = req.body.status;
  if (req.body.paymentStatus) booking.paymentStatus = req.body.paymentStatus;
  pushTimelineEntry(booking, req.body.status, req.body.label || req.body.status);

  if (req.body.status === "Service Completed" && booking.electrician) {
    const electrician = await Electrician.findById(booking.electrician._id);
    electrician.completedJobs += 1;
    electrician.currentWorkload = Math.max(0, electrician.currentWorkload - 1);
    await electrician.save();
  }

  await booking.save();
  res.json({ success: true, data: booking });
});

export const cancelBooking = catchAsync(async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) throw new AppError("Booking not found", 404);
  booking.status = "Cancelled";
  pushTimelineEntry(booking, "Cancelled", "Booking cancelled");
  await booking.save();
  res.json({ success: true, data: booking });
});

export const rescheduleBooking = catchAsync(async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) throw new AppError("Booking not found", 404);
  booking.scheduledDate = req.body.scheduledDate;
  booking.timeSlot = req.body.timeSlot;
  pushTimelineEntry(
    booking,
    booking.status,
    `Rescheduled to ${dayjs(req.body.scheduledDate).format("DD MMM YYYY")} ${req.body.timeSlot}`
  );
  await booking.save();
  res.json({ success: true, data: booking });
});

export const reassignElectrician = catchAsync(async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate("service");
  if (!booking) throw new AppError("Booking not found", 404);

  let electrician = null;
  let distanceKm = booking.distanceKm;
  let etaMinutes = booking.etaMinutes;

  if (req.body.electricianId) {
    electrician = await Electrician.findById(req.body.electricianId);
  } else {
    const assignment = await findNearestElectrician({
      serviceName: booking.service.name,
      coordinates: booking.coordinates
    });
    electrician = assignment?.electrician || null;
    distanceKm = assignment?.distanceKm || 0;
    etaMinutes = assignment?.etaMinutes || 0;
  }

  if (!electrician) throw new AppError("No electrician available", 404);

  booking.electrician = electrician._id;
  booking.distanceKm = distanceKm;
  booking.etaMinutes = etaMinutes;
  if (!["Technician Assigned", "Technician On The Way", "Work In Progress", "Service Completed"].includes(booking.status)) {
    booking.status = "Technician Assigned";
  }
  pushTimelineEntry(booking, "Technician Assigned", `Assigned to ${electrician.name}`);
  await booking.save();
  res.json({ success: true, data: booking });
});

export const getDashboardStats = catchAsync(async (_req, res) => {
  const [users, electricians, bookings, payments, invoices] = await Promise.all([
    User.countDocuments(),
    Electrician.countDocuments(),
    Booking.find(),
    Payment.find(),
    Invoice.countDocuments()
  ]);

  const revenue = payments
    .filter((payment) => payment.status === "Paid")
    .reduce((sum, payment) => sum + payment.amount, 0);

  res.json({
    success: true,
    data: {
      totalUsers: users,
      totalElectricians: electricians,
      totalBookings: bookings.length,
      totalRevenue: revenue,
      pendingPayments: payments.filter((item) => item.status === "Pending").length,
      activeJobs: bookings.filter((item) =>
        ["Booking Confirmed", "Technician Assigned", "Technician On The Way", "Work In Progress"].includes(item.status)
      ).length,
      invoices
    }
  });
});
