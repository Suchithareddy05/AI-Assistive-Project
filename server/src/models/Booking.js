import mongoose from "mongoose";
import { bookingStatuses, paymentStatuses, urgencyLevels } from "../constants/enums.js";

const bookingTimelineSchema = new mongoose.Schema(
  {
    status: { type: String, required: true },
    label: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
  },
  { _id: false }
);

const bookingSchema = new mongoose.Schema(
  {
    bookingId: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    service: { type: mongoose.Schema.Types.ObjectId, ref: "Service", required: true },
    electrician: { type: mongoose.Schema.Types.ObjectId, ref: "Electrician", default: null },
    scheduledDate: { type: String, required: true },
    timeSlot: { type: String, required: true },
    address: { type: String, required: true },
    coordinates: {
      latitude: { type: Number, required: true },
      longitude: { type: Number, required: true }
    },
    issueDescription: { type: String, required: true },
    urgency: { type: String, enum: urgencyLevels, default: "normal" },
    couponCode: { type: String, default: "" },
    notes: { type: String, default: "" },
    status: { type: String, enum: bookingStatuses, default: "Pending Payment" },
    distanceKm: { type: Number, default: 0 },
    etaMinutes: { type: Number, default: 0 },
    pricing: {
      serviceCharge: Number,
      visitingCharge: Number,
      tax: Number,
      discount: Number,
      total: Number
    },
    paymentStatus: { type: String, enum: paymentStatuses, default: "Pending" },
    paymentMethod: { type: String, default: "Cash" },
    invoice: { type: mongoose.Schema.Types.ObjectId, ref: "Invoice", default: null },
    timeline: [bookingTimelineSchema]
  },
  { timestamps: true }
);

bookingSchema.index({ user: 1, createdAt: -1 });
bookingSchema.index({ electrician: 1, createdAt: -1 });
bookingSchema.index({ status: 1, createdAt: -1 });

export const Booking = mongoose.model("Booking", bookingSchema);
