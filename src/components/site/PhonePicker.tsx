"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import { locations } from "@/data/locations";
import { site } from "@/data/site";

/**
 * The main line is the primary action. The chevron opens the ten direct
 * local lines for callers who already know which team they want.
 */
export function PhonePicker({ inverse = false }: { inverse?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <div
        className={`inline-flex h-11 items-stretch overflow-hidden whitespace-nowrap rounded-[var(--radius-sm)] border text-[0.9375rem] font-medium ${
          inverse ? "border-paper/30 text-paper" : "border-line text-ink"
        }`}
      >
        <a
          href={site.phoneHref}
          className={`inline-flex items-center gap-2 pl-4 pr-3 transition-colors ${
            inverse ? "hover:bg-paper/10" : "hover:bg-bone"
          }`}
        >
          <Phone className="h-4 w-4" />
          <span className="num">{site.phone}</span>
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-label="Choose a local team to call"
          className={`inline-flex items-center border-l px-2.5 transition-colors ${
            inverse ? "border-paper/30 hover:bg-paper/10" : "border-line hover:bg-bone"
          }`}
        >
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      </div>

      {open && (
        <div
          role="listbox"
          className="absolute right-0 top-[calc(100%+10px)] z-50 w-[22rem] overflow-hidden rounded-[var(--radius-md)] border border-line bg-white shadow-[var(--shadow-lift)]"
        >
          <p className="border-b border-line px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-mute">
            Or call your local team directly
          </p>
          <ul className="max-h-[22rem] overflow-y-auto py-1">
            {locations.map((l) => (
              <li key={l.slug}>
                <a
                  href={l.phoneHref}
                  className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm text-ink transition-colors hover:bg-bone"
                >
                  <span>
                    <span className="block font-medium">{l.city}</span>
                    <span className="block text-xs text-mute">{l.name}</span>
                  </span>
                  <span className="num shrink-0 text-[0.9375rem] text-accent-600">{l.phone}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
