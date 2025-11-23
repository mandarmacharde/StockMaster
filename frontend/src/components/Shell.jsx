import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";

export default function Shell({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 flex gap-6">
        <Sidebar />
        <main className="flex-1 py-6 animate-fadeIn">{children}</main>
      </div>
    </div>
  );
}

