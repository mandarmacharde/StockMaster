import { NavLink } from "react-router-dom";

const items = [
  { to: "/", label: "Dashboard", icon: "📊" },
  { to: "/products", label: "Products", icon: "📦" },
  { to: "/warehouses", label: "Warehouses", icon: "🏭" },
  { to: "/stock", label: "Stock", icon: "📋" },
  { to: "/receipts", label: "Receipts", icon: "📥" },
  { to: "/deliveries", label: "Deliveries", icon: "📤" },
  { to: "/transfers", label: "Transfers", icon: "🔄" },
  { to: "/adjustments", label: "Adjustments", icon: "⚙️" },
  { to: "/activity", label: "Activity", icon: "🕑" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gradient-to-b from-gray-50 to-white border-r border-gray-200 h-[calc(100vh-4rem)] sticky top-16">
      <nav className="p-4 flex flex-col gap-2">
        {items.map((i) => (
          <NavLink 
            key={i.to} 
            to={i.to} 
            className={({ isActive }) => 
              `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                isActive 
                  ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg transform scale-105" 
                  : "text-gray-700 hover:bg-gray-100 hover:text-blue-600"
              }`
            }
          >
            <span className="text-xl">{i.icon}</span>
            <span>{i.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
