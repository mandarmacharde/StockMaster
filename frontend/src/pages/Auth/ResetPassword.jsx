import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { resetPassword } from "../../api/auth.js";
import Button from "../../components/Button.jsx";
import { showError, showSuccess } from "../../utils/toast.js";

export default function ResetPassword() {
  const { state } = useLocation();
  const [email, setEmail] = useState(state?.email || "");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    if (!email || !password) return showError("Email and new password required");
    try { await resetPassword({ email, password }); showSuccess("Password updated"); navigate("/login"); } catch(err){ showError(err?.response?.data?.message || err.message); }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={submit} className="bg-white rounded-lg shadow p-6 w-full max-w-md">
        <h1 className="text-xl font-semibold mb-4">Reset Password</h1>
        <input className="w-full border rounded px-3 py-2 mb-3" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input type="password" className="w-full border rounded px-3 py-2 mb-3" placeholder="New password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <Button type="submit">Reset</Button>
      </form>
    </div>
  );
}

