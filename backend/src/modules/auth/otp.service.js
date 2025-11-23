import { sendOtpEmail } from "../../utils/sendEmail.js";

export async function dispatchOtp(email, otp) {
  return sendOtpEmail(email, otp);
}
