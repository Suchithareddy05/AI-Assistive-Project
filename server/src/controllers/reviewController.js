import { Review } from "../models/Review.js";
import { Electrician } from "../models/Electrician.js";
import { catchAsync } from "../utils/catchAsync.js";

export const createReview = catchAsync(async (req, res) => {
  const review = await Review.create({
    booking: req.body.booking,
    electrician: req.body.electrician,
    user: req.user._id,
    rating: req.body.rating,
    comment: req.body.comment
  });

  const reviews = await Review.find({ electrician: req.body.electrician });
  const average =
    reviews.reduce((sum, item) => sum + item.rating, 0) / Math.max(1, reviews.length);
  await Electrician.findByIdAndUpdate(req.body.electrician, {
    rating: Number(average.toFixed(1))
  });

  res.status(201).json({ success: true, data: review });
});

export const getElectricianReviews = catchAsync(async (req, res) => {
  const reviews = await Review.find({ electrician: req.params.electricianId })
    .populate("user", "name")
    .sort({ createdAt: -1 })
    .lean();
  res.json({ success: true, data: reviews });
});
