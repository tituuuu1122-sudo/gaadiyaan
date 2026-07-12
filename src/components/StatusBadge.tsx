import type { CarStatus } from "@/lib/types";

const MAP: Record<CarStatus, { color: string; label: string }> = {
  available: { color: "#2F9E44", label: "Available" },
  reserved: { color: "#E29E00", label: "Reserved" },
  sold: { color: "#D64545", label: "Sold" },
};

export default function StatusBadge({ status }: { status: CarStatus }) {
  const s = MAP[status];
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold tracking-wide font-mono"
      style={{ background: "#1B2430", color: s.color, border: `1.5px solid ${s.color}` }}
    >
      ● {s.label.toUpperCase()}
    </span>
  );
}
