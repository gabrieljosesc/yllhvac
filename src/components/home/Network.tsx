import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { ButtonLink } from "@/components/ui/Button";
import { getRatedLocations } from "@/lib/ratings";
import { NetworkMap } from "./NetworkMap";

export async function Network() {
  const locations = await getRatedLocations();
  const sorted = [...locations].sort((a, b) => b.reviews - a.reviews);
  return (
    <section className="panel-ink py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              inverse
              eyebrow="One company, ten front doors"
              title="Local names you already know. The same crews, standards and warranty behind each."
              lede="Each location keeps its own phone line, Google profile and neighbourhood knowledge. Behind the scenes they share dispatch, inventory and training."
            />
            <div className="mt-10">
              <NetworkMap />
            </div>
          </div>

          <div>
            <ul className="divide-y divide-paper/10 border-y border-paper/10">
              {sorted.map((l) => (
                <li key={l.slug}>
                  <Link
                    href={`/locations/${l.slug}`}
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-paper/5"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-[1.0625rem] font-medium text-paper">{l.name}</span>
                      <span className="block text-sm text-paper/55">{l.region}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="flex items-center gap-1.5 text-accent-200">
                        <Stars rating={l.rating} />
                        <span className="num text-sm text-paper/80">{l.rating.toFixed(1)}</span>
                        <span className="num text-xs text-paper/45">({l.reviews})</span>
                      </span>
                      <ArrowRight className="h-4 w-4 text-paper/40 transition-transform group-hover:translate-x-1 group-hover:text-accent" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href="/locations" variant="inverse">
                All locations and phone numbers
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
