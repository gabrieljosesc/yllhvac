import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/services";

export function ServicesList() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="What we do"
              title="Everything that heats, cools or ventilates a building."
              lede="Residential and commercial, installation and repair. Each service is handled by the local team nearest you, backed by the equipment and buying power of the whole company."
            />
            <figure className="photo mt-10 hidden aspect-[4/3] rounded-[var(--radius-md)] lg:block">
              <Image
                src="/images/locations/north-york/01.jpg"
                alt="Furnace and air conditioner installation in a finished basement"
                width={1448}
                height={1086}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="!h-full !w-full object-cover"
              />
            </figure>
          </div>

          <ol className="border-t border-line">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 60}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 border-b border-line py-7 transition-colors hover:bg-bone/40 sm:gap-6"
                >
                  <span className="num text-sm text-accent-600">0{i + 1}</span>
                  <span>
                    <span className="display-sm block text-ink transition-colors group-hover:text-accent-600">{s.name}</span>
                    <span className="mt-2 block max-w-[32rem] text-[0.9375rem] leading-relaxed text-mute">{s.short}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 self-center text-mute transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-600" />
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
