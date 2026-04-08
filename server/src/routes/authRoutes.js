import { Router } from "express";
import {
  forgotPassword,
  getProfile,
  login,
  register,
  updateProfile
} from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);

export default router;
