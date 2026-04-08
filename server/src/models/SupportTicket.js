import mongoose from "mongoose";
import { supportStatuses } from "../constants/enums.js";

const supportTicketSchema = new mongoose.Schema(
  {
    booking: { type: mongoose.Schema.Types.ObjectId, ref: "Booking", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    message: { type: String, required: true },
    status: { type: String, enum: supportStatuses, default: "Open" },
    adminNote: { type: String, default: "" }
  },
  { timestamps: true }
);

export const SupportTicket = mongoose.model("SupportTicket", supportTicketSchema);
