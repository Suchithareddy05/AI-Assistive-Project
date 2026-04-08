import { Router } from "express";
import {
  createQrPayment,
  getPayments,
  verifyPayment
} from "../controllers/paymentController.js";
import { authorize, protect } from "../middleware/auth.js";

const router = Router();

router.use(protect);
router.post("/qr", authorize("user"), createQrPayment);
router.patch("/:id/verify", authorize("user", "admin"), verifyPayment);
router.get("/", authorize("admin"), getPayments);

export default router;
