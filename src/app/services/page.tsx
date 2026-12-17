import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { CTA } from "@/components/site/CTA";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Furnace installation and repair, air conditioning, cold-climate heat pumps, water heaters, maintenance plans and commercial rooftop work across the GTA.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Heating, cooling and hot water, done properly."
        lede="Six core services, delivered by whichever of our ten teams is closest to you. Same equipment, same checklists, same warranty."
      />
      <section className="py-16 lg:py-24">
        <Container>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 3) * 70}>
                <Link href={`/services/${s.slug}`} className="group block">
                  <figure className="photo aspect-[4/3] rounded-[var(--radius-md)]">
                    <Image src={s.image.src} alt={s.image.alt} width={s.image.width} height={s.image.height} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="!h-full !w-full object-cover" />
                  </figure>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="eyebrow">{s.eyebrow}</p>
                      <h2 className="display-sm mt-2 text-ink transition-colors group-hover:text-accent-600">{s.name}</h2>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-mute">{s.short}</p>
                    </div>
                    <ArrowUpRight className="mt-7 h-5 w-5 shrink-0 text-mute transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-600" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <CTA />
    </>
  );
}
