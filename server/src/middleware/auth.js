import { User } from "../models/User.js";
import { Electrician } from "../models/Electrician.js";
import { catchAsync } from "../utils/catchAsync.js";
import { AppError } from "../utils/appError.js";
import { verifyToken } from "../utils/jwt.js";

export const protect = catchAsync(async (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    throw new AppError("Authentication required", 401);
  }

  const token = header.split(" ")[1];
  const decoded = verifyToken(token);

  let account = await User.findById(decoded.id).select("-password");
  if (!account) {
    account = await Electrician.findById(decoded.id).select("-password");
  }

  if (!account) {
    throw new AppError("Invalid token", 401);
  }

  req.user = account;
  next();
});

export const authorize = (...allowedRoles) => (req, _res, next) => {
  if (!allowedRoles.includes(req.user.role)) {
    return next(new AppError("Access denied", 403));
  }
  next();
};
