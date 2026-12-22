import Link from "next/link";
import { ArrowRight, BadgeDollarSign } from "lucide-react";
import { rebatesForService } from "@/data/rebates";

/** Compact rebate summary for a service page sidebar. Renders nothing if no program applies. */
export function RebateCallout({ serviceSlug }: { serviceSlug: string }) {
  const items = rebatesForService(serviceSlug).filter((m) => m.program.status === "open");
  if (items.length === 0) return null;
  return (
    <div className="mt-6 rounded-[var(--radius-md)] border border-accent/30 bg-accent/[0.06] p-7">
      <p className="eyebrow flex items-center gap-2">
        <BadgeDollarSign className="h-4 w-4" /> Rebates available
      </p>
      <ul className="mt-5 divide-y divide-accent/15">
        {items.map((m) => (
          <li key={`${m.program.slug}-${m.measure}`} className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0">
            <span className="text-[0.9375rem] text-ink">{m.measure}</span>
            <span className="num shrink-0 font-medium text-accent-600">{m.amount}</span>
          </li>
        ))}
      </ul>
      <Link href="/rebates" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-accent underline-offset-4 hover:text-accent-600">
        See every program and who qualifies <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}
