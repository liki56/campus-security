interface ProgressProps {
    label: string;
    value: number;
    suffix?: string;
    note?: string;
  }
  
  export default function Progress({ label, value, suffix = "%", note }: ProgressProps) {
    return (
      <div className="mb-4">
        <div className="flex justify-between mb-1 text-sm">
          <span>{label}</span>
          <span className="font-medium">{value}{suffix}</span>
        </div>
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 transition-all"
            style={{ width: `${value}%` }}
          ></div>
        </div>
        {note && <div className="text-xs text-slate-500 mt-1">{note}</div>}
      </div>
    );
  }
  