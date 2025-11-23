import nodemailer from "nodemailer";

// Create transporter only if email config is available
let transporter = null;

if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
  transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
} else {
  console.warn("⚠️  Email configuration not found. OTP emails will be logged to console instead.");
}

export async function sendEmail({ to, subject, text, html }) {
  // If email is not configured, log to console (for development)
  if (!transporter) {
    console.log("=".repeat(50));
    console.log("📧 EMAIL (Not configured - would send):");
    console.log(`To: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log(`Body: ${text || html}`);
    console.log("=".repeat(50));
    return Promise.resolve({ messageId: "console-log" });
  }

  const from = process.env.GMAIL_USER;
  try {
    return await transporter.sendMail({ from, to, subject, text, html });
  } catch (error) {
    console.error("Email send error:", error);
    throw new Error(`Failed to send email: ${error.message}`);
  }
}

export async function sendOtpEmail(to, otp) {
  const subject = "Your StockMaster OTP";
  const text = `Your OTP is ${otp}. It will expire in 5 minutes.`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2563eb;">StockMaster OTP</h2>
      <p>Your OTP code is:</p>
      <div style="background: #f3f4f6; padding: 20px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 5px; margin: 20px 0; border-radius: 8px;">
        ${otp}
      </div>
      <p style="color: #6b7280; font-size: 14px;">This code will expire in 5 minutes.</p>
      <p style="color: #6b7280; font-size: 12px; margin-top: 30px;">If you didn't request this code, please ignore this email.</p>
    </div>
  `;
  return sendEmail({ to, subject, text, html });
}
