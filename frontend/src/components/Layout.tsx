import { Link, useLocation, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, IdCard, Users, History, Settings } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const navItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    sub: "System overview and analytics",
  },
  {
    name: "Scan ID",
    href: "/scan",
    icon: IdCard,
    sub: "Verify student identity",
  },
  {
    name: "Students",
    href: "/students",
    icon: Users,
    sub: "Manage student database",
  },
  {
    name: "History",
    href: "/history",
    icon: History,
    sub: "View scan logs and activity",
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
    sub: "System configuration",
  },
];

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="flex h-screen w-full bg-slate-100">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 w-64 bg-slate-900 text-white flex flex-col">
        {/* Logo */}
        <div className="p-4 flex items-center gap-3 border-b border-slate-700">
          <div className="h-10 w-10 rounded-full bg-slate-700 grid place-items-center font-bold">
            🛡️
          </div>
          <div>
            <div className="font-semibold">Campus Security</div>
            <div className="text-xs text-slate-400">ID Verification System</div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map(({ name, href, icon: Icon, sub }) => {
            const active = location.pathname === href;
            return (
              <Link
                key={name}
                to={href}
                className={`flex items-start gap-3 px-3 py-2 rounded-lg transition ${
                  active
                    ? "bg-slate-800 text-white"
                    : "hover:bg-slate-800 text-slate-300"
                }`}
              >
                <Icon size={18} className="mt-1" />
                <div className="leading-tight">
                  <div className="text-sm font-medium">{name}</div>
                  <div className="text-xs text-slate-400">{sub}</div>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Footer with dropdown */}
        <div className="p-4 border-t border-slate-700 relative" ref={dropdownRef}>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-3 w-full hover:bg-slate-800 p-2 rounded-lg"
          >
            <div className="h-10 w-10 rounded-full bg-slate-700 grid place-items-center text-sm">
              AD
            </div>
            <div className="text-left">
              <div className="font-medium text-sm">Admin User</div>
              <div className="text-xs text-slate-400">System Administrator</div>
            </div>
          </button>

          {open && (
            <div className="absolute bottom-16 left-4 w-48 bg-white text-slate-800 rounded-lg shadow-lg z-50">
              <Link
                to="/profile"
                onClick={() => setOpen(false)}
                className="block px-4 py-2 text-sm hover:bg-slate-100"
              >
                👤 Profile
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm hover:bg-slate-100"
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 ml-64 flex flex-col">
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
