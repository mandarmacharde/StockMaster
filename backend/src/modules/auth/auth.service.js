import prisma from "../../config/prisma.js";
import { signToken } from "../../utils/jwt.js";
import { hashPassword, comparePassword } from "../../utils/password.js";
import { sendOtpEmail } from "../../utils/sendEmail.js";

function randomOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export async function register({ name, email, password }) {
  try {
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) {
      return { success: false, status: 400, message: "Email already in use" };
    }
    const hashed = await hashPassword(password);
    const user = await prisma.user.create({ data: { name, email, password: hashed } });
    const token = signToken({ id: user.id, email: user.email, role: user.role });
    return { success: true, data: { user: { id: user.id, name: user.name, email: user.email, role: user.role }, token } };
  } catch (err) {
    return { success: false, status: 500, message: err.message };
  }
}

export async function login({ email, password }) {
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || user.isDeleted || !user.isActive) {
      return { success: false, status: 401, message: "Invalid credentials" };
    }
    const ok = await comparePassword(password, user.password);
    if (!ok) return { success: false, status: 401, message: "Invalid credentials" };
    const token = signToken({ id: user.id, email: user.email, role: user.role });
    return { success: true, data: { user: { id: user.id, name: user.name, email: user.email, role: user.role }, token } };
  } catch (err) {
    return { success: false, status: 500, message: err.message };
  }
}

export async function sendOtp({ email }) {
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return { success: false, status: 404, message: "User not found" };
    const otp = randomOtp();
    const expires = new Date(Date.now() + 5 * 60 * 1000);
    await prisma.user.update({ where: { id: user.id }, data: { otp, otpExpiresAt: expires } });
    
    try {
      await sendOtpEmail(email, otp);
      return { success: true, message: "OTP sent to your email" };
    } catch (emailError) {
      // If email fails but OTP is saved, still return success in dev mode
      // In production, you might want to handle this differently
      console.error("Email sending failed:", emailError);
      if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
        // In development without email config, return OTP in response
        return { success: true, message: "OTP generated (email not configured)", data: { otp } };
      }
      throw emailError;
    }
  } catch (err) {
    console.error("Send OTP error:", err);
    return { success: false, status: 500, message: err.message || "Failed to send OTP" };
  }
}

export async function verifyOtp({ email, otp }) {
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.otp || !user.otpExpiresAt) {
      return { success: false, status: 400, message: "No OTP pending" };
    }
    if (user.otp !== otp) return { success: false, status: 400, message: "Invalid OTP" };
    if (new Date() > user.otpExpiresAt) return { success: false, status: 400, message: "OTP expired" };
    await prisma.user.update({ where: { id: user.id }, data: { otp: null, otpExpiresAt: null } });
    return { success: true, message: "OTP verified" };
  } catch (err) {
    return { success: false, status: 500, message: err.message };
  }
}

export async function resetPassword({ email, password }) {
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return { success: false, status: 404, message: "User not found" };
    const hashed = await hashPassword(password);
    await prisma.user.update({ where: { id: user.id }, data: { password: hashed } });
    return { success: true, message: "Password updated" };
  } catch (err) {
    return { success: false, status: 500, message: err.message };
  }
}
