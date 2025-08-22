import { NavLink } from "react-router-dom";
import { LayoutDashboard, Camera, Users, History, Settings } from "lucide-react";
import clsx from "clsx";

const items = [
  {
    to: "/dashboard",
    label: "Dashboard",
    sub: "System overview and analytics",
    icon: LayoutDashboard,
  },
  {
    to: "/scan",
    label: "Scan ID",
    sub: "Verify student identity",
    icon: Camera,
  },
  {
    to: "/students",
    label: "Students",
    sub: "Manage student database",
    icon: Users,
  },
  {
    to: "/history",
    label: "History",
    sub: "View scan logs and activity",
    icon: History,
  },
  {
    to: "/settings",
    label: "Settings",
    sub: "System configuration",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-[#0F172A] shadow-lg text-slate-200 flex flex-col">
      {/* Header / Logo */}
      <div className="px-4 py-4 flex items-center gap-3 border-b border-slate-700">
        <div className="h-8 w-8 rounded-lg bg-slate-600 grid place-items-center font-bold">
          🛡️
        </div>
        <div className="leading-tight">
          <div className="font-semibold">Campus Security</div>
          <div className="text-xs text-slate-400">ID Verification System</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-2 space-y-1">
        {items.map(({ to, label, sub, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                "flex items-center gap-3 px-3 py-2 rounded-xl transition-colors",
                isActive ? "bg-slate-700 text-white" : "hover:bg-slate-700/50"
              )
            }
          >
            <Icon size={18} className="flex-shrink-0" />
            <div className="leading-tight">
              <div className="text-sm font-medium">{label}</div>
              <div className="text-xs text-slate-400">{sub}</div>
            </div>
          </NavLink>
        ))}
      </nav>

      {/* Footer / User Info */}
      <div className="mt-auto p-4 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-full bg-slate-600 grid place-items-center text-[10px]">
            AD
          </div>
          <div>
            <div className="text-slate-200">Admin User</div>
            <div>System Administrator</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
