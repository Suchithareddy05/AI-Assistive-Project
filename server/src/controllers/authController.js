import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { Electrician } from "../models/Electrician.js";
import { catchAsync } from "../utils/catchAsync.js";
import { AppError } from "../utils/appError.js";

const signElectricianToken = (electrician) =>
  jwt.sign(
    { id: electrician._id, role: electrician.role, email: electrician.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );

export const register = catchAsync(async (req, res) => {
  const user = await User.create(req.body);
  const token = user.generateToken();
  res.status(201).json({
    success: true,
    data: { token, user: { ...user.toObject(), password: undefined } }
  });
});

export const login = catchAsync(async (req, res) => {
  const { email, password, role } = req.body;
  const Model = role === "electrician" ? Electrician : User;
  const account = await Model.findOne({ email });
  if (!account || !(await account.comparePassword(password))) {
    throw new AppError("Invalid credentials", 401);
  }

  const token =
    role === "electrician" ? signElectricianToken(account) : account.generateToken();

  res.json({
    success: true,
    data: {
      token,
      user: { ...account.toObject(), password: undefined }
    }
  });
});

export const getProfile = catchAsync(async (req, res) => {
  res.json({ success: true, data: req.user });
});

export const updateProfile = catchAsync(async (req, res) => {
  const updates = { ...req.body };
  delete updates.password;
  delete updates.role;
  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true
  }).select("-password");
  res.json({ success: true, data: user });
});

export const forgotPassword = catchAsync(async (_req, res) => {
  res.json({
    success: true,
    message: "Password reset flow is mocked in this demo. Contact support to reset."
  });
});
