import { Router } from "express";
import {
  createElectrician,
  deleteElectrician,
  getAdminBookings,
  getElectricians,
  getElectricianJobs,
  getInvoices,
  getUsers,
  updateElectrician
} from "../controllers/adminController.js";
import { authorize, protect } from "../middleware/auth.js";

const router = Router();

router.use(protect);
router.get("/electrician/jobs", authorize("electrician"), getElectricianJobs);

router.use(authorize("admin"));
router.get("/bookings", getAdminBookings);
router.get("/users", getUsers);
router.get("/electricians", getElectricians);
router.post("/electricians", createElectrician);
router.put("/electricians/:id", updateElectrician);
router.delete("/electricians/:id", deleteElectrician);
router.get("/invoices", getInvoices);

export default router;
