import { LOGO_MARK_INNER, LOGO_MARK_VIEWBOX } from "@/lib/logo-mark";

/** The client's mark: blue snowflake and red flame over a steel-and-blue swoosh. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox={LOGO_MARK_VIEWBOX}
      className={className}
      aria-hidden="true"
      // Static, author-controlled SVG shared with the favicon and OG image.
      dangerouslySetInnerHTML={{ __html: LOGO_MARK_INNER }}
    />
  );
}

/** Mark + "YLL HVAC" wordmark + tagline, as on the client's brand assets. */
export function Logo({ inverse = false, className = "" }: { inverse?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-10 w-auto shrink-0" />
      <span className="flex flex-col">
        <span className="font-logo text-[1.5rem] leading-none tracking-[-0.01em]">
          <span className={inverse ? "wordmark-steel-inverse" : "wordmark-steel"}>YLL</span>
          <span className="wordmark-blue ml-[0.3em]">HVAC</span>
        </span>
        <span className={`mt-1 text-[0.5625rem] font-semibold uppercase leading-none tracking-[0.17em] ${inverse ? "text-paper/70" : "text-ink/65"}`}>
          Heating <span className="text-accent">·</span> Cooling <span className="text-accent">·</span> Ventilation
        </span>
      </span>
    </span>
  );
}
