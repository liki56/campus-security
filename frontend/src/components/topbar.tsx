import { Power, Radio } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-14 bg-white border-b flex items-center justify-between px-4">
      <div className="text-xl font-semibold">Dashboard</div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Radio size={16} className="text-emerald-500" />
          <span>System Status: Active</span>
        </div>
        <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 text-white">
          <Power size={16} /> Logout
        </button>
      </div>
    </header>
  );
}
