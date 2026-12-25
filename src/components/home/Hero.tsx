import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { getNetworkStats } from "@/lib/ratings";

export async function Hero() {
  const networkStats = await getNetworkStats();
  return (
    <section className="relative overflow-hidden">
      <Container wide>
        <div className="grid grid-cols-1 items-end gap-12 pb-16 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24 lg:pt-16">
          <div className="relative z-10">
            <p className="eyebrow">Heating &amp; cooling · Greater Toronto Area</p>
            <h1 className="display-xl mt-6 max-w-[12ch] text-balance text-ink">
              The company behind the GTA&rsquo;s best&#8209;reviewed local HVAC teams.
            </h1>
            <p className="lede mt-7 max-w-[34rem]">
              Ten neighbourhood teams from Oshawa to Newmarket, one standard of workmanship and a
              24&#8209;hour line that is answered by someone who can actually send a truck.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="/contact" size="lg">
                Book a service <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/locations" variant="ghost" size="lg">
                Find your local team
              </ButtonLink>
            </div>

            <dl className="mt-14 grid max-w-[36rem] grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-7 sm:grid-cols-4">
              <Stat value={String(networkStats.locations)} label="Local teams" />
              <Stat value={`${networkStats.reviews}+`} label="Google reviews" />
              <Stat value={networkStats.averageRating.toFixed(2)} label="Average rating" />
              <Stat value="24/7" label="Emergency service" />
            </dl>
          </div>

          <div className="relative lg:pl-6">
            <figure className="photo aspect-[4/5] rounded-[var(--radius-lg)] lg:aspect-[3/4] lg:max-h-[660px]">
              <Image
                src="/images/locations/oshawa/11.jpg"
                alt="A YLL technician servicing a rooftop unit"
                width={1200}
                height={1600}
                priority
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="!h-full !w-full object-cover"
              />
            </figure>
            <figure className="photo absolute -bottom-8 -left-2 hidden w-[42%] rounded-[var(--radius-md)] shadow-[var(--shadow-lift)] ring-8 ring-paper sm:block lg:-left-10 lg:w-[40%]">
              <Image
                src="/images/locations/richmond-hill/06.jpg"
                alt="A newly installed cold-climate heat pump"
                width={944}
                height={872}
                sizes="(min-width: 1024px) 18vw, 40vw"
                className="aspect-[5/4] !h-auto object-cover"
              />
            </figure>
            <p className="absolute right-4 top-4 rounded-full bg-paper/90 px-3 py-1.5 text-xs font-semibold text-ink backdrop-blur">
              Photographed on our own jobs
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="order-2 text-xs font-medium uppercase tracking-[0.12em] text-mute">{label}</dt>
      <dd className="num order-1 text-3xl text-ink">{value}</dd>
    </div>
  );
}
