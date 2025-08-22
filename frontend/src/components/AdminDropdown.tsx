import { useState } from "react";
import { ChevronDown, LogOut, Settings, User } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white border-b shadow-sm relative">
      <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>

      {/* Admin Dropdown */}
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 px-3 py-2 rounded-md bg-gray-100 hover:bg-gray-200 transition"
        >
          <span className="text-sm font-medium text-gray-700">Admin</span>
          <ChevronDown size={16} className="text-gray-600" />
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg z-50">
            <ul className="py-1">
              <li>
                <a
                  href="#profile"
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <User size={14} /> Profile
                </a>
              </li>
              <li>
                <a
                  href="#settings"
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <Settings size={14} /> Settings
                </a>
              </li>
              <li>
                <button
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  onClick={() => alert("Logging out...")}
                >
                  <LogOut size={14} /> Logout
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
