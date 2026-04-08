import { Invoice } from "../models/Invoice.js";
import { Booking } from "../models/Booking.js";
import { catchAsync } from "../utils/catchAsync.js";
import { AppError } from "../utils/appError.js";
import { generateInvoiceBuffer } from "../utils/invoice.js";

export const downloadInvoice = catchAsync(async (req, res) => {
  const booking = await Booking.findById(req.params.bookingId).populate([
    { path: "service" },
    { path: "user", select: "-password" },
    { path: "electrician", select: "-password" }
  ]);

  if (!booking) throw new AppError("Booking not found", 404);

  const { buffer, invoiceNumber } = await generateInvoiceBuffer(booking, {
    email: process.env.SUPPORT_EMAIL,
    phone: process.env.SUPPORT_PHONE
  });

  let invoice = await Invoice.findOne({ booking: booking._id });
  if (!invoice) {
    invoice = await Invoice.create({
      booking: booking._id,
      invoiceNumber,
      fileName: `${invoiceNumber}.pdf`
    });
    booking.invoice = invoice._id;
    await booking.save();
  }

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${invoice.fileName || `${invoiceNumber}.pdf`}"`
  );
  res.send(buffer);
});

export const getInvoiceByBooking = catchAsync(async (req, res) => {
  const invoice = await Invoice.findOne({ booking: req.params.bookingId });
  res.json({ success: true, data: invoice });
});
