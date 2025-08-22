type Status = "Granted" | "Denied" | "Pending";

interface StatusPillProps {
  status: Status;
}

export default function StatusPill({ status }: StatusPillProps) {
  const colors: Record<Status, string> = {
    Granted: "bg-emerald-100 text-emerald-700",
    Denied: "bg-rose-100 text-rose-700",
    Pending: "bg-amber-100 text-amber-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${colors[status]}`}
    >
      {status}
    </span>
  );
}
