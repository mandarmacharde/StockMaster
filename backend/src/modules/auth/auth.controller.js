import { register, login, sendOtp, verifyOtp, resetPassword } from "./auth.service.js";

export async function registerController(req, res, next) {
  try {
    const { name, email, password } = req.body;
    const result = await register({ name, email, password });
    if (!result.success) return res.status(result.status).json(result);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function loginController(req, res, next) {
  try {
    const { email, password } = req.body;
    const result = await login({ email, password });
    if (!result.success) return res.status(result.status).json(result);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function sendOtpController(req, res, next) {
  try {
    const { email } = req.body;
    const result = await sendOtp({ email });
    if (!result.success) return res.status(result.status).json(result);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function verifyOtpController(req, res, next) {
  try {
    const { email, otp } = req.body;
    const result = await verifyOtp({ email, otp });
    if (!result.success) return res.status(result.status).json(result);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function resetPasswordController(req, res, next) {
  try {
    const { email, password } = req.body;
    const result = await resetPassword({ email, password });
    if (!result.success) return res.status(result.status).json(result);
    res.json(result);
  } catch (err) {
    next(err);
  }
}
