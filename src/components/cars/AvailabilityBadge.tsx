import type { CarStatus } from "@/types/database";

interface AvailabilityBadgeProps {
  status: CarStatus;
  size?: "sm" | "md";
}

export function AvailabilityBadge({ status, size = "sm" }: AvailabilityBadgeProps) {
  const padding = size === "md" ? "px-3.5 py-1.5 text-xs" : "px-2.5 py-1 text-[11px]";

  if (status === "AVAILABLE") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-950/80 font-semibold uppercase tracking-[0.14em] text-emerald-300 backdrop-blur-md ${padding}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
        Available
      </span>
    );
  }

  if (status === "NOT AVAILABLE") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-950/80 font-semibold uppercase tracking-[0.14em] text-amber-200 backdrop-blur-md ${padding}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
        Not Available
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-rose-400/35 bg-rose-950/85 font-semibold uppercase tracking-[0.14em] text-rose-200 backdrop-blur-md ${padding}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
      Sold
    </span>
  );
}
