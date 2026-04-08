import mongoose from "mongoose";
import { Service } from "../models/Service.js";
import { catchAsync } from "../utils/catchAsync.js";
import { AppError } from "../utils/appError.js";

export const getServices = catchAsync(async (req, res) => {
  const { search = "", category = "", sort = "featured" } = req.query;
  const query = {};
  if (search) query.name = { $regex: search, $options: "i" };
  if (category) query.category = category;

  let sortQuery = { featured: -1, createdAt: -1 };
  if (sort === "price-asc") sortQuery = { price: 1 };
  if (sort === "price-desc") sortQuery = { price: -1 };
  if (sort === "name") sortQuery = { name: 1 };

  const services = await Service.find(query).sort(sortQuery).lean();
  res.json({ success: true, data: services });
});

export const getService = catchAsync(async (req, res) => {
  const filter = mongoose.isValidObjectId(req.params.id)
    ? { $or: [{ _id: req.params.id }, { slug: req.params.id }] }
    : { slug: req.params.id };
  const service = await Service.findOne(filter).lean();
  if (!service) throw new AppError("Service not found", 404);
  res.json({ success: true, data: service });
});

export const createService = catchAsync(async (req, res) => {
  const service = await Service.create(req.body);
  res.status(201).json({ success: true, data: service });
});

export const updateService = catchAsync(async (req, res) => {
  const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
    new: true
  });
  if (!service) throw new AppError("Service not found", 404);
  res.json({ success: true, data: service });
});

export const deleteService = catchAsync(async (req, res) => {
  await Service.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: "Service deleted" });
});
