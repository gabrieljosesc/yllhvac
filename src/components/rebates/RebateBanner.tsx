import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { headlineRebate } from "@/data/rebates";

/** Slim band for the home page pointing at /rebates. */
export function RebateBanner() {
  return (
    <section className="border-y border-line bg-accent/[0.07]">
      <Container>
        <Link href="/rebates" className="group flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.9375rem] text-ink">
            <span className="mr-3 inline-flex items-center rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-paper">Rebates</span>
            Ontario pays up to <span className="num font-semibold">{headlineRebate.amount}</span> toward {headlineRebate.what}, and a federal rebate of up to <span className="num font-semibold">$10,000</span> opens in early 2027.
          </p>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent-600 group-hover:underline">
            See what you qualify for <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </Container>
    </section>
  );
}
