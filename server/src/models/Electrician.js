import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { roles } from "../constants/enums.js";

const electricianSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    role: {
      type: String,
      enum: [roles.ELECTRICIAN],
      default: roles.ELECTRICIAN
    },
    skills: [{ type: String, required: true }],
    availability: { type: Boolean, default: true },
    active: { type: Boolean, default: true },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    completedJobs: { type: Number, default: 0 },
    currentWorkload: { type: Number, default: 0 },
    avatar: { type: String, default: "" },
    coordinates: {
      latitude: { type: Number, required: true },
      longitude: { type: Number, required: true }
    },
    assignedJobs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Booking" }]
  },
  { timestamps: true }
);

electricianSchema.pre("save", async function save(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

electricianSchema.methods.comparePassword = function comparePassword(password) {
  return bcrypt.compare(password, this.password);
};

export const Electrician = mongoose.model("Electrician", electricianSchema);
