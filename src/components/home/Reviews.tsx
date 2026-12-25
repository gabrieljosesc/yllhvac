import { ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { Reveal } from "@/components/ui/Reveal";
import { asOfLabel, getNetworkStats, getRatedLocations } from "@/lib/ratings";

/**
 * Review figures come from each location's Google profile via src/lib/ratings.ts
 * (refreshed daily). We show numbers and link out rather than reproduce quotes.
 */
export async function Reviews() {
  const [locations, networkStats] = await Promise.all([getRatedLocations(), getNetworkStats()]);
  const top = [...locations].sort((a, b) => b.reviews - a.reviews).slice(0, 6);
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Reputation"
              title={
                <>
                  <span className="num">{networkStats.averageRating.toFixed(2)}</span> stars across{" "}
                  <span className="num">{networkStats.reviews}</span> public reviews.
                </>
              }
              lede="Every one of our ten locations is rated 4.9 or 5.0 on Google. The reviews are public, unedited and written by people whose basements we have stood in."
            />
            <div className="mt-8 flex items-center gap-3 text-accent-600">
              <Stars rating={networkStats.averageRating} className="[&_svg]:h-5 [&_svg]:w-5" />
              <span className="text-sm text-mute">
                {networkStats.live ? "Google ratings, updated daily" : `Google ratings, ${asOfLabel(networkStats.asOf)}`}
              </span>
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {top.map((l, i) => (
              <Reveal as="li" key={l.slug} delay={i * 60}>
                <a
                  href={l.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-line bg-white p-6 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-500 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="display-sm text-ink">{l.name}</p>
                      <p className="mt-1 text-sm text-mute">{l.region}</p>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-mute transition-colors group-hover:text-accent-600" />
                  </div>
                  <div className="mt-8 flex items-end justify-between">
                    <div>
                      <span className="num text-4xl text-ink">{l.rating.toFixed(1)}</span>
                      <Stars rating={l.rating} className="ml-2 text-star" />
                    </div>
                    <span className="num text-sm text-mute">{l.reviews} reviews</span>
                  </div>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
