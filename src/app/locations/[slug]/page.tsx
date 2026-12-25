import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/site/PageSkeleton";
import { ArrowRight, Clock, ExternalLink, MapPin, PenLine, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Stars } from "@/components/ui/Stars";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { CTA } from "@/components/site/CTA";
import { locations } from "@/data/locations";
import { getRatedLocation, reviewUrl } from "@/lib/ratings";
import { services } from "@/data/services";
import { JsonLd, localBusinessJsonLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/locations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const l = await getRatedLocation(slug);
  if (!l) return {};
  return {
    title: `${l.name} · ${l.city}`,
    description: `${l.name} is part of YLL Heating & Cooling. ${l.blurb} Call ${l.phone}, open 24 hours. Rated ${l.rating.toFixed(1)} from ${l.reviews} Google reviews.`,
    openGraph: { images: [{ url: l.hero.src, alt: l.hero.alt }] },
  };
}

export default function LocationPage({ params }: PageProps<"/locations/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <LocationPageContent params={params} />
    </Suspense>
  );
}

async function LocationPageContent({ params }: { params: PageProps<"/locations/[slug]">["params"] }) {
  const { slug } = await params;
  const l = await getRatedLocation(slug);
  if (!l) notFound();

  const idx = locations.findIndex((x) => x.slug === l.slug);
  const prev = locations[(idx - 1 + locations.length) % locations.length];
  const next = locations[(idx + 1) % locations.length];
  const gallery = l.gallery.filter((g) => g.src !== l.hero.src);

  return (
    <>
      <JsonLd data={localBusinessJsonLd(l)} />
      <PageHero eyebrow={`${l.region} · part of YLL Heating & Cooling`} title={l.name} lede={l.blurb} image={l.hero}>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <ButtonLink href={l.phoneHref} size="lg">
            <Phone className="h-4 w-4" /> {l.phone}
          </ButtonLink>
          <ButtonLink href={`/contact?location=${l.slug}`} variant="ghost" size="lg">
            Book online <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </PageHero>

      <section className="border-b border-line bg-bone/50">
        <Container>
          <dl className="grid grid-cols-1 gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
            <Fact icon={<MapPin className="h-4 w-4" />} label="Address">
              <a href={l.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent-600">{l.address}</a>
            </Fact>
            <Fact icon={<Phone className="h-4 w-4" />} label="Direct line">
              <a href={l.phoneHref} className="num hover:text-accent-600">{l.phone}</a>
            </Fact>
            <Fact icon={<Clock className="h-4 w-4" />} label="Hours">Open 24 hours, 7 days</Fact>
            <Fact icon={<ExternalLink className="h-4 w-4" />} label="Google rating">
              <a href={l.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent-600">
                <Stars rating={l.rating} className="text-star" />
                <span className="num">{l.rating.toFixed(1)}</span>
                <span className="num text-mute">({l.reviews} reviews)</span>
              </a>
              <a
                href={reviewUrl(l)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-sm text-accent-600 hover:underline"
              >
                <PenLine className="h-3.5 w-3.5" /> Leave a review
              </a>
            </Fact>
          </dl>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="eyebrow">Services in {l.city}</p>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="group flex items-center justify-between py-3.5 text-[0.9375rem] text-ink hover:text-accent-600">
                      {s.name}
                      <ArrowRight className="h-4 w-4 text-mute transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-[var(--radius-md)] border border-line bg-white p-6">
                <p className="text-sm font-medium text-ink">Prefer the local site?</p>
                <p className="mt-1 text-sm text-mute">This team also publishes its own pages and offers.</p>
                <a href={l.website} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-accent-600 hover:underline">
                  {l.website.replace(/^https?:\/\//, "").replace(/\/$/, "")} <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div>
              <div className="flex items-end justify-between">
                <p className="eyebrow">Recent work in {l.city}</p>
                <span className="num text-sm text-mute">{l.gallery.length} photos</span>
              </div>
              <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {gallery.map((g, i) => (
                  <Reveal as="li" key={g.src} delay={(i % 3) * 60} className={i === 0 ? "col-span-2 row-span-2" : ""}>
                    <figure className={`photo h-full rounded-[var(--radius-sm)] ${i === 0 ? "aspect-square" : "aspect-square"}`}>
                      <Image src={g.src} alt={`${g.alt} ${i + 1}`} width={g.width} height={g.height} sizes={i === 0 ? "(min-width: 1024px) 40vw, 66vw" : "(min-width: 1024px) 20vw, 33vw"} className="!h-full !w-full object-cover" />
                    </figure>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <nav className="border-t border-line" aria-label="Other locations">
        <Container>
          <div className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <Link href={`/locations/${prev.slug}`} className="group py-8 sm:pr-8">
              <span className="eyebrow">Previous</span>
              <span className="display-sm mt-2 block text-ink group-hover:text-accent-600">{prev.name}</span>
            </Link>
            <Link href={`/locations/${next.slug}`} className="group py-8 sm:pl-8 sm:text-right">
              <span className="eyebrow">Next</span>
              <span className="display-sm mt-2 block text-ink group-hover:text-accent-600">{next.name}</span>
            </Link>
          </div>
        </Container>
      </nav>

      <CTA title={`Need a hand in ${l.city}?`} body={`Call ${l.name} directly on ${l.phone}, or book online and the ${l.city} team will call you back.`} />
    </>
  );
}

function Fact({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-mute">
        <span className="text-accent-600">{icon}</span> {label}
      </dt>
      <dd className="mt-2 text-[0.9375rem] text-ink">{children}</dd>
    </div>
  );
}
