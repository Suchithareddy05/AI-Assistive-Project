import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    duration: { type: String, required: true },
    icon: { type: String, default: "Zap" },
    image: { type: String, default: "" },
    included: [{ type: String }],
    excluded: [{ type: String }],
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

serviceSchema.index({ category: 1, featured: -1 });

export const Service = mongoose.model("Service", serviceSchema);
