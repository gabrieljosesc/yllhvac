import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { CTA } from "@/components/site/CTA";
import { getNetworkStats } from "@/lib/ratings";

export const metadata: Metadata = {
  title: "About",
  description:
    "YLL Heating & Cooling is the company behind ten locally branded HVAC teams across the Greater Toronto Area. Here is how we are organised and what we stand for.",
};

const values = [
  { title: "Local names, one company", body: "Each of our ten teams trades under the name its neighbourhood knows. The vans, the training, the parts inventory and the warranty are all YLL." },
  { title: "Measured work", body: "Load calculations before quotes, gauges before refrigerant, photos after every job. Opinions are cheap; measurements are what we sell." },
  { title: "Honest advice", body: "If a repair makes sense, we repair. If replacement makes sense, we show you the numbers. Nobody here is paid on upsell." },
  { title: "Always reachable", body: "Ten lines, all open 24 hours, answered by dispatchers who can see every technician's day. No voicemail at 2 a.m." },
];

export default async function AboutPage() {
  const networkStats = await getNetworkStats();
  return (
    <>
      <PageHero
        eyebrow="About YLL"
        title="One company. Ten front doors across the GTA."
        lede="YLL Heating & Cooling grew one neighbourhood at a time. Today the network covers the city from Etobicoke to Oshawa and north to Newmarket, with every team working to the same standard."
        image={{ src: "/images/locations/oshawa/01.jpg", width: 1200, height: 1600, alt: "A YLL technician at work on a rooftop unit" }}
      />

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <SectionHeading
              eyebrow="How we are organised"
              title="Why ten names instead of one?"
              lede="Because people hire the company down the street. A homeowner in Thorncliffe Park wants East York HVAC, not a head office. Keeping local names keeps local accountability, while the company behind them provides the scale: shared dispatch, bulk purchasing, cross-trained crews and a single warranty."
            />
            <dl className="grid grid-cols-2 gap-8 self-end">
              <Stat value={String(networkStats.locations)} label="Locations" />
              <Stat value={`${networkStats.reviews}+`} label="Google reviews" />
              <Stat value={networkStats.averageRating.toFixed(2)} label="Average rating" />
              <Stat value={String(networkStats.photos)} label="Job photos online" />
            </dl>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-bone/50 py-16 lg:py-24">
        <Container>
          <SectionHeading eyebrow="What we stand for" title="Four promises every team is held to." />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 70} className="rounded-[var(--radius-md)] border border-line bg-paper p-7">
                <span className="num text-sm text-accent-600">0{i + 1}</span>
                <h3 className="display-sm mt-4 text-ink">{v.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-mute">{v.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container wide>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { src: "/images/locations/pickering/10.jpg", w: 1290, h: 1593, alt: "Crane lift of a rooftop unit against the Toronto skyline" },
              { src: "/images/locations/north-york/04.jpg", w: 828, h: 964, alt: "Attic air handler and insulated ductwork" },
              { src: "/images/locations/downtown-toronto/03.jpg", w: 1290, h: 1430, alt: "Gas fireplace installation" },
            ].map((p) => (
              <figure key={p.src} className="photo aspect-[4/5] rounded-[var(--radius-md)]">
                <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(min-width: 640px) 33vw, 100vw" className="!h-full !w-full object-cover" />
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <CTA title="Work with a company that will still answer in ten years." />
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-t border-line pt-5">
      <dd className="num text-4xl text-ink">{value}</dd>
      <dt className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-mute">{label}</dt>
    </div>
  );
}
