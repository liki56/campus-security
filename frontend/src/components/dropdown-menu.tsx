import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

interface DropdownMenuProps {
  userName: string;
  role: string;
}

export default function DropdownMenu({ userName, role }: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close menu if clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    // Later you can clear auth token here
    navigate("/login");
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Admin button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg shadow-md"
      >
        <span className="w-8 h-8 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full">
          {userName.charAt(0)}
        </span>
        <div className="text-left">
          <p className="text-sm font-medium">{userName}</p>
          <p className="text-xs text-gray-500">{role}</p>
        </div>
      </button>

      {/* Dropdown menu */}
      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-50">
          <Link
            to="/profile"
            className="block px-4 py-2 hover:bg-gray-100 text-sm"
            onClick={() => setOpen(false)}
          >
            👤 Profile
          </Link>
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
          >
            🚪 Logout
          </button>
        </div>
      )}
    </div>
  );
}
