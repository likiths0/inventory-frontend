import { NavLink, useNavigate } from "react-router-dom";
import {LayoutDashboard,Truck,ClipboardList,ShieldCheck,ReceiptText,User,FileText,Settings,LogOut} from "lucide-react";

const navItems = [
  { to: "/main/dashboard", icon: <LayoutDashboard size={18} />, label: "Dashboard" },
  { to: "/main/inward", icon: <Truck size={18} />, label: "Inward" },
  { to: "/main/outward", icon: <ClipboardList size={18} />, label: "Outward" },
  { to: "/main/inventory", icon: <ShieldCheck size={18} />, label: "Inventory" },
  { to: "/main/deliverychallan", icon: <ReceiptText size={18} />, label: "Delivery Challan" },
  { to: "/main/admin", icon: <User size={18} />, label: "Admin Panel" },
  { to: "/main/report", icon: <FileText size={18} />, label: "Report" },
];

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };
  return (
    <aside className="h-screen w-64 bg-gray-100 p-1 transition-all">
      <div className="h-full flex flex-col justify-between rounded-2xl p-4 shadow bg-sky-700">

        {/* Logo Section */}
        <div className="flex items-center gap-3 mb-10">
          <img
            src="/CedLogo_Nb.png"
            alt="Logo"
            className="w-32 h-9 object-contain"
          />
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-2 flex-grow">
          {navItems.map(({ to, icon, label }) => (
            <NavLink
              to={to}
              key={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-xl font-medium transition ${
                  isActive
                    ? "bg-white text-sky-800 shadow-sm"
                    : "text-white hover:bg-white hover:text-sky-800"
                }`
              }
            >
              {icon}
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <p className="text-xs text-center text-gray-400 mt-4">
              Made by <span className="text-white font-medium">@CED Labs Pvt Ltd</span>
        </p>

      </div>
    </aside>
  );
}
