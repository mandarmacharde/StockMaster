import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { verifyOtp } from "../../api/auth.js";
import Button from "../../components/Button.jsx";
import { showError, showSuccess } from "../../utils/toast.js";

export default function VerifyOTP() {
  const { state } = useLocation();
  const [email, setEmail] = useState(state?.email || "");
  const [otp, setOtp] = useState(state?.otp || "");
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    if (!email || !otp) return showError("Email and OTP required");
    try { 
      await verifyOtp({ email, otp }); 
      showSuccess("OTP verified successfully!"); 
      navigate("/reset", { state: { email } }); 
    } catch(err){ 
      showError(err?.response?.data?.message || err.message); 
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-4">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl mb-4 shadow-lg">
            <span className="text-3xl">✓</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Verify OTP</h1>
          <p className="text-gray-600">Enter the 6-digit code sent to your email</p>
        </div>

        <form onSubmit={submit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input 
              type="email"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none bg-white"
              placeholder="you@example.com" 
              value={email} 
              onChange={(e)=>setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">OTP Code</label>
            <input 
              type="text"
              maxLength={6}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none bg-white text-center text-2xl font-mono tracking-widest"
              placeholder="000000" 
              value={otp} 
              onChange={(e)=>setOtp(e.target.value.replace(/\D/g, ''))}
              required
            />
            {state?.otp && (
              <p className="mt-2 text-xs text-gray-500 text-center">
                💡 Hint: OTP was {state.otp}
              </p>
            )}
          </div>

          <Button type="submit" className="w-full py-3 text-lg">
            Verify OTP
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm">
            Didn't receive?{" "}
            <a href="/forgot" className="text-indigo-600 hover:text-indigo-700 font-semibold transition-colors">
              Resend OTP
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

