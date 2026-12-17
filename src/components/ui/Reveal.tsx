"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Progressive reveal. The server-rendered element is visible; on mount, if it
 * is below the fold it is hidden and revealed when it scrolls into view.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "figure";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return; // already on screen
    el.classList.add("reveal-hidden");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Reveal when in view, or if the user has already scrolled past it.
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            el.classList.remove("reveal-hidden");
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.classList.remove("reveal-hidden");
    };
  }, []);

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  );
}
