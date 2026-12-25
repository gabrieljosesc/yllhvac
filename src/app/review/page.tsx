import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Stars } from "@/components/ui/Stars";
import { PageHero } from "@/components/site/PageHero";
import { getRatedLocations, reviewUrl } from "@/lib/ratings";

export const metadata: Metadata = {
  title: "Leave a review",
  description: "Had a YLL Heating & Cooling team out? Pick the location that did the work and leave them a Google review.",
  robots: { index: false, follow: true },
};

/**
 * The link technicians and the office send after a job:
 * yllheatingandcooling.ca/review. Picking a location opens Google's review
 * box for that listing. /review/<slug> skips the choice and goes straight there.
 */
export default async function ReviewPage() {
  const locations = await getRatedLocations();
  return (
    <>
      <PageHero
        eyebrow="Thank you"
        title="Which team did the work?"
        lede="Choose your location and Google will open the review box for that team. It takes about a minute and it is the best thanks a crew can get."
      />
      <section className="py-16 lg:py-24">
        <Container>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map((l, i) => (
              <Reveal as="li" key={l.slug} delay={(i % 3) * 60}>
                <a
                  href={reviewUrl(l)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-center justify-between gap-4 rounded-[var(--radius-md)] border border-line bg-white p-6 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-500 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
                >
                  <div>
                    <p className="display-sm text-ink">{l.name}</p>
                    <p className="mt-1 text-sm text-mute">{l.city} · {l.region}</p>
                    <p className="mt-3 flex items-center gap-2 text-sm text-mute">
                      <Stars rating={l.rating} className="text-star" />
                      <span className="num">{l.rating.toFixed(1)}</span>
                      <span className="num">({l.reviews})</span>
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-mute transition-colors group-hover:text-accent-600" />
                </a>
              </Reveal>
            ))}
          </ul>
          <p className="mt-10 max-w-prose text-sm text-mute">
            Reviews go to Google, not to us, and we never edit or filter them. If something went wrong on your job, please
            call your local team first so we can put it right.
          </p>
        </Container>
      </section>
    </>
  );
}
