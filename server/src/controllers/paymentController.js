import { Booking } from "../models/Booking.js";
import { Payment } from "../models/Payment.js";
import { catchAsync } from "../utils/catchAsync.js";
import { AppError } from "../utils/appError.js";
import { buildQrPayload, generateQrCodeDataUrl } from "../utils/qr.js";
import { pushTimelineEntry } from "../services/timelineService.js";

export const createQrPayment = catchAsync(async (req, res) => {
  const booking = await Booking.findById(req.body.bookingId).populate("user service electrician");
  if (!booking) throw new AppError("Booking not found", 404);

  const payment = await Payment.findOne({ booking: booking._id });
  if (!payment) throw new AppError("Payment not found", 404);

  const payload = buildQrPayload({
    bookingId: booking.bookingId,
    amount: booking.pricing.total,
    upiId: payment.upiId || process.env.MERCHANT_UPI_ID || "voltfix@upi"
  });

  payment.qrPayload = payload;
  payment.qrCodeDataUrl = await generateQrCodeDataUrl(payload);
  await payment.save();

  res.json({ success: true, data: payment });
});

export const verifyPayment = catchAsync(async (req, res) => {
  const payment = await Payment.findById(req.params.id);
  if (!payment) throw new AppError("Payment not found", 404);

  const booking = await Booking.findById(payment.booking).populate("electrician");
  if (!booking) throw new AppError("Booking not found", 404);

  payment.status = req.body.status || "Paid";
  payment.transactionReference = `TXN-${Date.now()}`;
  payment.verificationNotes = "Mock verification completed";
  await payment.save();

  booking.paymentStatus = payment.status;
  if (payment.status === "Paid") {
    booking.status = booking.electrician ? "Technician Assigned" : "Booking Confirmed";
    pushTimelineEntry(booking, "Booking Confirmed", "Payment received and booking confirmed");
    if (booking.electrician) {
      pushTimelineEntry(booking, "Technician Assigned", "Technician ready for service");
    }
  }
  if (payment.status === "Cancelled") {
    booking.status = "Pending Payment";
  }
  await booking.save();

  res.json({ success: true, data: { payment, booking } });
});

export const getPayments = catchAsync(async (_req, res) => {
  const payments = await Payment.find()
    .populate("booking")
    .populate("user", "-password")
    .sort({ createdAt: -1 })
    .lean();
  res.json({ success: true, data: payments });
});
