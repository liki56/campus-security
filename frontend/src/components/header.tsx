import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center justify-end p-4 bg-gray-100 relative">
      {/* Admin Button */}
      <button
        onClick={() => setOpen(!open)}
        className="px-4 py-2 bg-white border rounded-md shadow hover:bg-gray-50"
      >
        Admin ⌄
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-4 top-14 w-40 bg-white border rounded-md shadow-lg z-50">
          <ul>
            <li>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
                Profile
              </button>
            </li>
            <li>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600">
                Logout
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
