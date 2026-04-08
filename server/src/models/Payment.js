import mongoose from "mongoose";
import { paymentMethods, paymentStatuses } from "../constants/enums.js";

const paymentSchema = new mongoose.Schema(
  {
    booking: { type: mongoose.Schema.Types.ObjectId, ref: "Booking", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    amount: { type: Number, required: true },
    method: { type: String, enum: paymentMethods, required: true },
    status: { type: String, enum: paymentStatuses, default: "Pending" },
    qrPayload: { type: String, default: "" },
    qrCodeDataUrl: { type: String, default: "" },
    upiId: { type: String, default: "" },
    transactionReference: { type: String, default: "" },
    verificationNotes: { type: String, default: "" }
  },
  { timestamps: true }
);

paymentSchema.index({ booking: 1 });
paymentSchema.index({ user: 1, createdAt: -1 });
paymentSchema.index({ status: 1, createdAt: -1 });

export const Payment = mongoose.model("Payment", paymentSchema);
