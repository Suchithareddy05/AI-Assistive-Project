import { Router } from "express";
import {
  createReview,
  getElectricianReviews
} from "../controllers/reviewController.js";
import { authorize, protect } from "../middleware/auth.js";

const router = Router();

router.get("/electrician/:electricianId", getElectricianReviews);
router.post("/", protect, authorize("user"), createReview);

export default router;
