import { Router } from "express";
import {
  registerController,
  loginController,
  sendOtpController,
  verifyOtpController,
  resetPasswordController,
} from "./auth.controller.js";

const router = Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.post("/send-otp", sendOtpController);
router.post("/verify-otp", verifyOtpController);
router.post("/reset-password", resetPasswordController);

export default router;
