import type { RebateStatus } from "@/data/rebates";

const styles: Record<RebateStatus, { label: string; className: string }> = {
  open: { label: "Open now", className: "bg-accent/10 text-accent-600 ring-accent/30" },
  coming: { label: "Announced, not open yet", className: "bg-star/15 text-[#7a5a14] ring-star/40" },
  closed: { label: "Closed", className: "bg-bone text-mute ring-line" },
};

export function StatusBadge({ status }: { status: RebateStatus }) {
  const s = styles[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${s.className}`}>
      {status === "open" && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />}
      {s.label}
    </span>
  );
}
