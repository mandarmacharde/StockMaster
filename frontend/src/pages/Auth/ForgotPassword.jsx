import { useState } from "react";
import { sendOtp } from "../../api/auth.js";
import Button from "../../components/Button.jsx";
import { showError, showSuccess } from "../../utils/toast.js";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    if (!email) return showError("Email required");
    try { 
      const response = await sendOtp({ email });
      if (response?.data?.data?.otp) {
        // Development mode - OTP returned in response
        const devOtp = response.data.data.otp;
        setOtp(devOtp);
        showSuccess(`OTP generated! Check below or backend console.`);
      } else {
        showSuccess("OTP sent to your email");
      }
      navigate("/verify-otp", { state: { email, otp: response?.data?.data?.otp } }); 
    } catch(err){ showError(err?.response?.data?.message || err.message); }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-4">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl mb-4 shadow-lg">
            <span className="text-3xl">🔐</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Forgot Password</h1>
          <p className="text-gray-600">Enter your email to receive an OTP</p>
        </div>

        <form onSubmit={submit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input 
              type="email"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-white"
              placeholder="you@example.com" 
              value={email} 
              onChange={(e)=>setEmail(e.target.value)}
              required
            />
          </div>

          {otp && (
            <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
              <p className="text-sm font-medium text-blue-900 mb-2">📧 OTP (Development Mode):</p>
              <div className="text-2xl font-bold text-blue-600 text-center tracking-widest font-mono">
                {otp}
              </div>
              <p className="text-xs text-blue-700 mt-2 text-center">Also check backend console</p>
            </div>
          )}

          <Button type="submit" className="w-full py-3 text-lg">
            Send OTP
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm">
            Remember your password?{" "}
            <a href="/login" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

