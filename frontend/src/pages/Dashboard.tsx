import { Camera, TrendingUp, Shield, Clock } from "lucide-react";

export default function Dashboard() {
  const activity = [
    { name: "John Smith", roll: "CS2021001", status: "Granted", ago: "2 minutes ago" },
    { name: "Sarah Johnson", roll: "CS2021002", status: "Denied", ago: "5 minutes ago", note: "Invalid ID card" },
    { name: "Mike Wilson", roll: "CS2021003", status: "Granted", ago: "8 minutes ago" },
    { name: "Emily Brown", roll: "CS2021004", status: "Pending", ago: "11 minutes ago" },
  ];

  const StatusPill = ({ status }: { status: string }) => {
    const statusColors = {
      Granted: "bg-green-100 text-green-800",
      Denied: "bg-red-100 text-red-800",
      Pending: "bg-yellow-100 text-yellow-800",
    };
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[status as keyof typeof statusColors]}`}>
        {status}
      </span>
    );
  };

  // Greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b shadow-sm">
        <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
        <div className="text-sm text-gray-600">
          System Status: <span className="text-green-600 font-medium">Active</span>
        </div>
      </header>

      {/* Body */}
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        <p className="text-gray-700 text-sm font-medium">{getGreeting()}, welcome to the AI Campus Security System 👋</p>

        {/* KPI Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {/* Total Scans Today */}
          <div className="p-6 rounded-lg shadow bg-blue-500 text-white transform transition hover:scale-105">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-sm font-medium opacity-90">Total Scans Today</h3>
                <p className="text-2xl font-bold mt-2">247</p>
                <p className="text-xs opacity-90 mt-2">ID verifications completed • ↑ 12% vs last month</p>
              </div>
              <Camera size={18} className="opacity-80" />
            </div>
          </div>

          {/* Access Granted */}
          <div className="p-6 rounded-lg shadow bg-green-500 text-white transform transition hover:scale-105">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-sm font-medium opacity-90">Access Granted</h3>
                <p className="text-2xl font-bold mt-2">231</p>
                <p className="text-xs opacity-90 mt-2">Valid ID cards detected • ↑ 9% vs last month</p>
              </div>
              <TrendingUp size={18} className="opacity-80" />
            </div>
          </div>

          {/* Access Denied */}
          <div className="p-6 rounded-lg shadow bg-red-500 text-white transform transition hover:scale-105">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-sm font-medium opacity-90">Access Denied</h3>
                <p className="text-2xl font-bold mt-2">16</p>
                <p className="text-xs opacity-90 mt-2">Invalid or missing IDs • ↓ 3% vs last month</p>
              </div>
              <Shield size={18} className="opacity-80" />
            </div>
          </div>

          {/* Success Rate */}
          <div className="p-6 rounded-lg shadow bg-blue-600 text-white transform transition hover:scale-105">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-sm font-medium opacity-90">Success Rate</h3>
                <p className="text-2xl font-bold mt-2">93.5%</p>
                <p className="text-xs opacity-90 mt-2">Overall accuracy • ↑ 2% vs last month</p>
              </div>
              <TrendingUp size={18} className="opacity-80" />
            </div>
          </div>
        </div>

        {/* System Performance + Activity */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* System Performance */}
          <div className="xl:col-span-2 bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">System Performance</h2>
            <div className="space-y-6">
              {[
                { label: "ID Detection Accuracy", value: "95%" },
                { label: "OCR Recognition Rate", value: "91%" },
                { label: "Processing Speed", value: "82% • 1.3s avg" },
                { label: "System Uptime", value: "99.8%" },
              ].map((metric, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">{metric.label}</span>
                    <span className="text-sm text-gray-600">{metric.value}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-700 ease-out"
                      style={{ width: metric.value.includes("%") ? metric.value.split("%")[0] + "%" : "80%" }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {activity.map((a, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between p-4 border rounded-lg transition hover:shadow-md ${
                    a.status === "Granted"
                      ? "border-green-200"
                      : a.status === "Denied"
                      ? "border-red-200"
                      : "border-yellow-200"
                  }`}
                >
                  <div className="flex-1">
                    <div className="font-medium text-sm text-gray-800">{a.name}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {a.roll} {a.note && <span className="text-red-500">• {a.note}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusPill status={a.status} />
                    <div className="text-xs text-gray-500 flex items-center">
                      <Clock size={12} className="mr-1" />
                      {a.ago}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Today's Summary */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-2 text-gray-700 font-medium mb-4">
            <Clock size={18} /> Today's Summary
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg border text-center">
              <div className="text-xs text-gray-500 uppercase tracking-wide">Peak Hour</div>
              <div className="text-2xl font-semibold text-gray-800 mt-1">08:00 AM</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg border text-center">
              <div className="text-xs text-gray-500 uppercase tracking-wide">Students Verified</div>
              <div className="text-2xl font-semibold text-green-600 mt-1">247</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg border text-center">
              <div className="text-xs text-gray-500 uppercase tracking-wide">Security Alerts</div>
              <div className="text-2xl font-semibold text-yellow-600 mt-1">2</div>
            </div>
          </div>
          <div className="mt-4 text-xs text-gray-500 text-center">
            Full Year Data • Source: Vertical • Security demo
          </div>
        </div>
      </main>
    </div>
  );
}
