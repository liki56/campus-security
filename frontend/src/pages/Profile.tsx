import { Card, CardContent } from "@/components/card"; // if you don’t have shadcn ui, I’ll rewrite without it
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  const adminUser = {
    name: "Admin User",
    role: "System Administrator",
    email: "admin@campus.com",
    phone: "+91 98765 43210",
    joined: "Jan 2025",
  };

  return (
    <div className="flex justify-center items-center h-full p-6">
      <Card className="w-full max-w-md rounded-2xl shadow-lg bg-white">
        <CardContent className="p-6 space-y-4">
          {/* Avatar */}
          <div className="flex flex-col items-center">
            <div className="h-20 w-20 rounded-full bg-slate-700 text-white flex items-center justify-center text-xl font-bold">
              AD
            </div>
            <h2 className="mt-3 text-xl font-semibold">{adminUser.name}</h2>
            <p className="text-sm text-slate-500">{adminUser.role}</p>
          </div>

          {/* Details */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="font-medium">Email:</span>
              <span>{adminUser.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Phone:</span>
              <span>{adminUser.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Joined:</span>
              <span>{adminUser.joined}</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={() => navigate("/settings")}
              className="px-4 py-2 bg-slate-200 rounded-lg hover:bg-slate-300 text-sm"
            >
              Edit Profile
            </button>
            <button
              onClick={() => navigate(-1)}
              className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 text-sm"
            >
              Back
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
