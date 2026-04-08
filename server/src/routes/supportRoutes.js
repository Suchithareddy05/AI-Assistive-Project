import { Router } from "express";
import {
  createTicket,
  getTickets,
  updateTicket
} from "../controllers/supportController.js";
import { authorize, protect } from "../middleware/auth.js";

const router = Router();

router.use(protect);
router.get("/", getTickets);
router.post("/", authorize("user"), createTicket);
router.patch("/:id", authorize("admin"), updateTicket);

export default router;
