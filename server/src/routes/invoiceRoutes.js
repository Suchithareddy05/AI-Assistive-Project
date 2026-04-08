import { Router } from "express";
import { downloadInvoice, getInvoiceByBooking } from "../controllers/invoiceController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.use(protect);
router.get("/:bookingId/download", downloadInvoice);
router.get("/:bookingId", getInvoiceByBooking);

export default router;
