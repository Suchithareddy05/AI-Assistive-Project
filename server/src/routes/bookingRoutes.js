import { Router } from "express";
import {
  cancelBooking,
  createBooking,
  getBookingById,
  getDashboardStats,
  getMyBookings,
  reassignElectrician,
  rescheduleBooking,
  updateBookingStatus
} from "../controllers/bookingController.js";
import { authorize, protect } from "../middleware/auth.js";

const router = Router();

router.use(protect);
router.get("/", getMyBookings);
router.get("/stats/overview", authorize("admin"), getDashboardStats);
router.get("/:id", getBookingById);
router.post("/", authorize("user"), createBooking);
router.patch("/:id/status", authorize("admin", "electrician"), updateBookingStatus);
router.patch("/:id/reschedule", authorize("user", "admin"), rescheduleBooking);
router.patch("/:id/cancel", authorize("user", "admin"), cancelBooking);
router.patch("/:id/reassign", authorize("admin"), reassignElectrician);

export default router;
