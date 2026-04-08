import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema(
  {
    booking: { type: mongoose.Schema.Types.ObjectId, ref: "Booking", required: true, unique: true },
    invoiceNumber: { type: String, required: true, unique: true },
    fileName: { type: String, default: "" },
    generatedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export const Invoice = mongoose.model("Invoice", invoiceSchema);
