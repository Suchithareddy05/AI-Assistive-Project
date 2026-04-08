import PDFDocument from "pdfkit";
import { v4 as uuid } from "uuid";

export const generateInvoiceBuffer = (booking, support = {}) =>
  new Promise((resolve) => {
    const doc = new PDFDocument({ margin: 40 });
    const chunks = [];
    const invoiceNumber = `INV-${uuid().slice(0, 8).toUpperCase()}`;

    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve({ buffer: Buffer.concat(chunks), invoiceNumber }));

    doc.fontSize(22).text("VoltFix");
    doc.fontSize(10).text("Professional Electrician Booking Platform");
    doc.moveDown();
    doc.fontSize(12).text(`Invoice Number: ${invoiceNumber}`);
    doc.text(`Booking ID: ${booking.bookingId}`);
    doc.text(`Generated Date: ${new Date().toLocaleString()}`);
    doc.moveDown();

    doc.fontSize(14).text("Customer");
    doc.fontSize(11).text(`Name: ${booking.user.name}`);
    doc.text(`Address: ${booking.address}`);
    doc.text(`Email: ${booking.user.email}`);
    doc.text(`Phone: ${booking.user.phone}`);
    doc.moveDown();

    doc.fontSize(14).text("Service");
    doc.fontSize(11).text(`Service: ${booking.service.name}`);
    doc.text(`Date: ${booking.scheduledDate}`);
    doc.text(`Time Slot: ${booking.timeSlot}`);
    doc.text(`Issue: ${booking.issueDescription}`);
    doc.text(`Electrician: ${booking.electrician?.name || "To be assigned"}`);
    doc.text(`Payment Method: ${booking.paymentMethod}`);
    doc.text(`Payment Status: ${booking.paymentStatus}`);
    doc.text(`Booking Status: ${booking.status}`);
    doc.moveDown();

    doc.fontSize(14).text("Amount Breakdown");
    doc.fontSize(11).text(`Service Charge: INR ${booking.pricing.serviceCharge}`);
    doc.text(`Visiting Charge: INR ${booking.pricing.visitingCharge}`);
    doc.text(`Tax: INR ${booking.pricing.tax}`);
    doc.text(`Discount: INR ${booking.pricing.discount}`);
    doc.fontSize(13).text(`Total: INR ${booking.pricing.total}`);
    doc.moveDown();

    doc.fontSize(11).text(`Support Email: ${support.email || "support@voltfix.local"}`);
    doc.text(`Support Phone: ${support.phone || "+91-9876543210"}`);
    doc.end();
  });
