import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg border-b border-blue-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-white hover:text-blue-100 transition-colors">
          📦 StockMaster
        </Link>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white font-semibold text-sm">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <span className="text-white font-medium text-sm">{user?.name}</span>
          </div>
          <button 
            onClick={logout} 
            className="text-sm text-white hover:text-red-200 font-medium transition-colors px-3 py-1.5 rounded-md hover:bg-white/10"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
