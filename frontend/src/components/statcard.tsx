import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  rightIcon?: ReactNode;
  className?: string;
}

export default function StatCard({ title, value, subtitle, rightIcon, className }: StatCardProps) {
  return (
    <div className={`card p-4 flex flex-col ${className || ""}`}>
      <div className="flex justify-between items-start">
        <div>
          <div className="text-sm text-slate-1000">{title}</div>
          <div className="text-2xl font-semibold">{value}</div>
        </div>
        {rightIcon}
      </div>
      {subtitle && <div className="text-xs text-slate-1000 mt-1">{subtitle}</div>}
    </div>
  );
}
