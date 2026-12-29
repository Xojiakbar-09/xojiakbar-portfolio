import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "In Progress" | "Completed" | "Upcoming";
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const dotClass =
    status === "Completed"
      ? "bg-emerald-400/85"
      : status === "In Progress"
        ? "bg-amber-300/85"
        : "bg-neutral-400";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#141414] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4D4D4]",
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", dotClass)} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
