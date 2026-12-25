import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Stars } from "@/components/ui/Stars";
import { PageHero } from "@/components/site/PageHero";
import { CTA } from "@/components/site/CTA";
import { NetworkMap } from "@/components/home/NetworkMap";
import { getNetworkStats, getRatedLocations } from "@/lib/ratings";

export async function generateMetadata(): Promise<Metadata> {
  const networkStats = await getNetworkStats();
  return {
    title: "Locations",
    description: `Ten YLL Heating & Cooling teams across the GTA: Toronto, East York, North York, Etobicoke, Vaughan, Richmond Hill, Newmarket, Pickering and Oshawa. ${networkStats.reviews} Google reviews.`,
  };
}

const groups = ["Downtown Core", "Downtown & East End", "East Toronto", "North Toronto", "West Toronto", "York Region", "Durham Region"];

export default async function LocationsPage() {
  const locations = await getRatedLocations();
  return (
    <>
      <PageHero
        eyebrow="Locations"
        title="Ten teams. One phone call away, wherever you are in the GTA."
        lede="Each location answers its own line and knows its own streets. Pick yours for the direct number, address, hours and recent work."
      />
      <section className="panel-ink">
        <Container>
          <div className="py-12">
            <NetworkMap />
          </div>
        </Container>
      </section>
      <section className="py-16 lg:py-24">
        <Container>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {groups.flatMap((g) => locations.filter((l) => l.region === g)).map((l, i) => (
              <Reveal as="li" key={l.slug} delay={(i % 3) * 70}>
                <article className="group">
                  <Link href={`/locations/${l.slug}`} className="block">
                    <figure className="photo aspect-[4/3] rounded-[var(--radius-md)]">
                      <Image src={l.hero.src} alt={l.hero.alt} width={l.hero.width} height={l.hero.height} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="!h-full !w-full object-cover" />
                    </figure>
                  </Link>
                  <div className="mt-5">
                    <p className="eyebrow">{l.region}</p>
                    <div className="mt-2 flex items-start justify-between gap-4">
                      <Link href={`/locations/${l.slug}`} className="display-sm text-ink transition-colors group-hover:text-accent-600">
                        {l.name}
                      </Link>
                      <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-mute" />
                    </div>
                    <p className="mt-2 text-sm text-mute">{l.address}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
                      <a href={l.phoneHref} className="num inline-flex items-center gap-2 text-[0.9375rem] font-medium text-ink hover:text-accent-600">
                        <Phone className="h-4 w-4 text-accent-600" /> {l.phone}
                      </a>
                      <span className="flex items-center gap-1.5 text-star">
                        <Stars rating={l.rating} />
                        <span className="num text-sm text-ink">{l.rating.toFixed(1)}</span>
                        <span className="num text-xs text-mute">({l.reviews})</span>
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <CTA />
    </>
  );
}
