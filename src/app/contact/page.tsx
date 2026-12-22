import type { Metadata } from "next";
import { Suspense } from "react";
import { Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LeadForm } from "@/components/forms/LeadForm";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { REBATE_SERVICE } from "@/data/rebates";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Book a service",
  description: "Book a furnace, air conditioning, heat pump or water heater service anywhere in the GTA. A dispatcher calls you back, 24 hours a day.",
};

/** Reads ?location= and ?service= at request time; the rest of the page stays static. */
async function PrefilledForm({ searchParams }: { searchParams: PageProps<"/contact">["searchParams"] }) {
  const sp = await searchParams;
  const location = typeof sp.location === "string" && locations.some((l) => l.slug === sp.location) ? sp.location : "";
  const service = typeof sp.service === "string" && (services.some((s) => s.slug === sp.service) || sp.service === REBATE_SERVICE.slug) ? sp.service : "";
  return <LeadForm defaultLocation={location} defaultService={service} />;
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  return (
    <section className="py-12 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow">Book a service</p>
            <h1 className="display-lg mt-5 text-balance text-ink">Tell us what is going on. A dispatcher will call you back.</h1>
            <p className="lede mt-6">
              For no heat, no cooling or a gas smell, call us right now. For everything else, the form takes a minute.
            </p>

            <div className="mt-8 rounded-[var(--radius-md)] border border-line bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mute">Main line, open 24 hours</p>
              <a href={site.phoneHref} className="num mt-2 block text-2xl font-medium text-ink hover:text-accent-600">
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="mt-1 block text-sm text-mute hover:text-ink">
                {site.email}
              </a>
            </div>

            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mute">Direct local lines</p>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {locations.map((l) => (
                  <li key={l.slug}>
                    <a href={l.phoneHref} className="group flex items-center justify-between py-3 text-[0.9375rem] text-ink">
                      <span>
                        <span className="font-medium">{l.city}</span>
                        <span className="ml-2 text-sm text-mute">{l.name}</span>
                      </span>
                      <span className="num inline-flex items-center gap-2 text-accent-600 group-hover:underline">
                        <Phone className="h-3.5 w-3.5" /> {l.phone}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative">
            <Suspense fallback={<LeadForm />}>
              <PrefilledForm searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </Container>
    </section>
  );
}
