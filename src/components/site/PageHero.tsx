import Image from "next/image";
import { type ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export function PageHero({
  eyebrow,
  title,
  lede,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  image?: { src: string; width: number; height: number; alt: string };
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-line">
      <Container wide>
        <div className={`grid grid-cols-1 gap-10 pb-14 pt-10 lg:pt-16 ${image ? "lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16 lg:pb-20" : "lg:pb-16"}`}>
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="display-xl mt-5 max-w-[14ch] text-balance text-ink">{title}</h1>
            {lede && <p className="lede mt-6 max-w-[36rem]">{lede}</p>}
            {children}
          </div>
          {image && (
            <figure className="photo aspect-[4/3] rounded-[var(--radius-lg)] lg:aspect-[5/4]">
              <Image src={image.src} alt={image.alt} width={image.width} height={image.height} priority sizes="(min-width: 1024px) 42vw, 100vw" className="!h-full !w-full object-cover" />
            </figure>
          )}
        </div>
      </Container>
    </section>
  );
}
