import { SupportTicket } from "../models/SupportTicket.js";
import { catchAsync } from "../utils/catchAsync.js";

export const createTicket = catchAsync(async (req, res) => {
  const ticket = await SupportTicket.create({
    booking: req.body.booking,
    user: req.user._id,
    message: req.body.message
  });
  res.status(201).json({ success: true, data: ticket });
});

export const getTickets = catchAsync(async (req, res) => {
  const filter = req.user.role === "admin" ? {} : { user: req.user._id };
  const tickets = await SupportTicket.find(filter)
    .populate("booking")
    .populate("user", "-password")
    .sort({ createdAt: -1 })
    .lean();
  res.json({ success: true, data: tickets });
});

export const updateTicket = catchAsync(async (req, res) => {
  const ticket = await SupportTicket.findByIdAndUpdate(req.params.id, req.body, {
    new: true
  });
  res.json({ success: true, data: ticket });
});
