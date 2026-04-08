import { Router } from "express";
import {
  createService,
  deleteService,
  getService,
  getServices,
  updateService
} from "../controllers/serviceController.js";
import { authorize, protect } from "../middleware/auth.js";

const router = Router();

router.get("/", getServices);
router.get("/:id", getService);
router.post("/", protect, authorize("admin"), createService);
router.put("/:id", protect, authorize("admin"), updateService);
router.delete("/:id", protect, authorize("admin"), deleteService);

export default router;
