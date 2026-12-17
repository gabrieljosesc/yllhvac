import Link from "next/link";
import { CalendarClock, Phone } from "lucide-react";
import { site } from "@/data/site";

/** Thumb-reach actions on small screens. Hidden on desktop. */
export function MobileCTABar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-line bg-line lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <a href={site.phoneHref} className="flex h-14 items-center justify-center gap-2 bg-paper text-sm font-semibold text-ink">
        <Phone className="h-4 w-4 text-accent-600" /> <span className="num">{site.phone}</span>
      </a>
      <Link href="/contact" className="flex h-14 items-center justify-center gap-2 bg-ink text-sm font-semibold text-paper">
        <CalendarClock className="h-4 w-4 text-accent" /> Book a service
      </Link>
    </div>
  );
}
