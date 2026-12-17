import { type ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  inverse = false,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  inverse?: boolean;
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-[42rem] ${className}`}>
      {eyebrow && <p className={`eyebrow mb-4 ${inverse ? "text-accent-200" : ""}`}>{eyebrow}</p>}
      <h2 className={`display-lg text-balance ${inverse ? "text-paper" : "text-ink"}`}>{title}</h2>
      {lede && <p className={`lede mt-5 ${inverse ? "text-paper/75" : ""}`}>{lede}</p>}
    </div>
  );
}
