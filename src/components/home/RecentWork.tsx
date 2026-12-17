import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const picks = [
  { src: "/images/locations/pickering/02.jpg", w: 1243, h: 1600, city: "Pickering", note: "Rooftop unit crane lift" },
  { src: "/images/locations/downtown-toronto/01.jpg", w: 1096, h: 1600, city: "Toronto", note: "High-efficiency furnace" },
  { src: "/images/locations/richmond-hill/01.jpg", w: 1290, h: 1323, city: "Richmond Hill", note: "Cold-climate heat pump" },
  { src: "/images/locations/vaughan/02.jpg", w: 1290, h: 853, city: "Vaughan", note: "Winter rooftop service" },
  { src: "/images/locations/newmarket/11.jpg", w: 1290, h: 1114, city: "Newmarket", note: "Central air replacement" },
  { src: "/images/locations/east-york/10.jpg", w: 1230, h: 1113, city: "East York", note: "Condenser on new pad" },
  { src: "/images/locations/north-york/08.jpg", w: 828, h: 598, city: "North York", note: "Commercial rooftop ductwork" },
  { src: "/images/locations/etobicoke/07.jpg", w: 1016, h: 1139, city: "Etobicoke", note: "Lennox air conditioner" },
];

export function RecentWork() {
  return (
    <section className="border-t border-line py-20 lg:py-28">
      <Container wide>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Recent work" title="Unedited photos from our own jobs." />
          <Link href="/locations" className="text-sm font-medium text-ink underline decoration-accent underline-offset-4 hover:text-accent-600">
            Browse all galleries
          </Link>
        </div>
      </Container>
      <div className="marquee-viewport mt-12 overflow-hidden pb-4">
        <ul className="marquee marquee-slow flex w-max">
          {[...picks, ...picks].map((p, i) => (
            <li key={`${p.src}-${i}`} aria-hidden={i >= picks.length || undefined} className="w-[68vw] max-w-[22rem] shrink-0 pr-4 sm:w-[40vw] lg:w-[20rem]">
              <figure className="photo aspect-[4/5] rounded-[var(--radius-md)]">
                <Image src={p.src} alt={i < picks.length ? `${p.note} in ${p.city}` : ""} width={p.w} height={p.h} sizes="(min-width: 1024px) 320px, 70vw" className="!h-full !w-full object-cover" />
              </figure>
              <figcaption className="mt-3 flex items-baseline justify-between text-sm">
                <span className="font-medium text-ink">{p.note}</span>
                <span className="text-mute">{p.city}</span>
              </figcaption>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
