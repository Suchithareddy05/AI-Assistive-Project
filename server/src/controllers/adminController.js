import { Electrician } from "../models/Electrician.js";
import { Invoice } from "../models/Invoice.js";
import { Booking } from "../models/Booking.js";
import { User } from "../models/User.js";
import { catchAsync } from "../utils/catchAsync.js";

export const getUsers = catchAsync(async (_req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: users });
});

export const getElectricians = catchAsync(async (_req, res) => {
  const electricians = await Electrician.find().select("-password").sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: electricians });
});

export const createElectrician = catchAsync(async (req, res) => {
  const electrician = await Electrician.create(req.body);
  res.status(201).json({ success: true, data: electrician });
});

export const updateElectrician = catchAsync(async (req, res) => {
  const electrician = await Electrician.findByIdAndUpdate(req.params.id, req.body, {
    new: true
  }).select("-password");
  res.json({ success: true, data: electrician });
});

export const deleteElectrician = catchAsync(async (req, res) => {
  await Electrician.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: "Electrician removed" });
});

export const getInvoices = catchAsync(async (_req, res) => {
  const invoices = await Invoice.find().populate("booking").lean();
  res.json({ success: true, data: invoices });
});

export const getAdminBookings = catchAsync(async (_req, res) => {
  const bookings = await Booking.find()
    .populate("service")
    .populate("user", "-password")
    .populate("electrician", "-password")
    .populate("invoice")
    .sort({ createdAt: -1 })
    .lean();

  res.json({ success: true, data: bookings });
});

export const getElectricianJobs = catchAsync(async (req, res) => {
  const bookings = await Booking.find({ electrician: req.user._id })
    .populate("service")
    .populate("user", "-password")
    .populate("electrician", "-password")
    .populate("invoice")
    .sort({ createdAt: -1 })
    .lean();

  res.json({ success: true, data: bookings });
});
