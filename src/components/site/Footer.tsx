import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { cacheLife } from "next/cache";

async function copyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await copyrightYear();
  return (
    <footer className="panel-ink mt-auto">
      <Container wide>
        <div className="grid grid-cols-1 gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10 lg:py-20">
          <div>
            <Logo inverse />
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-paper/70">
              {site.tagline} Ten local teams, one company, one standard of work.
            </p>
            <p className="mt-6 text-sm text-paper/55">{site.hours}</p>
            <p className="mt-3 text-[0.9375rem]">
              <a href={site.phoneHref} className="num text-paper/85 transition-colors hover:text-paper">{site.phone}</a>
            </p>
            <p className="mt-1 text-[0.9375rem]">
              <a href={`mailto:${site.email}`} className="text-paper/85 transition-colors hover:text-paper">{site.email}</a>
            </p>
          </div>

          <div>
            <h3 className="eyebrow text-accent-200">Services</h3>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-[0.9375rem] text-paper/80 transition-colors hover:text-paper">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow text-accent-200">Locations</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-1">
              {locations.map((l) => (
                <li key={l.slug}>
                  <Link href={`/locations/${l.slug}`} className="text-[0.9375rem] text-paper/80 transition-colors hover:text-paper">
                    {l.city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow text-accent-200">Company</h3>
            <ul className="mt-5 space-y-3">
              <li><Link href="/about" className="text-[0.9375rem] text-paper/80 hover:text-paper">About</Link></li>
              <li><Link href="/rebates" className="text-[0.9375rem] text-paper/80 hover:text-paper">Rebates & grants</Link></li>
              <li><Link href="/contact" className="text-[0.9375rem] text-paper/80 hover:text-paper">Book a service</Link></li>
              <li><Link href="/locations" className="text-[0.9375rem] text-paper/80 hover:text-paper">Find your local team</Link></li>
              <li><Link href="/privacy" className="text-[0.9375rem] text-paper/80 hover:text-paper">Privacy</Link></li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-paper/10 py-12 lg:grid-cols-[1.4fr_2fr] lg:gap-10">
          <div>
            <h3 className="eyebrow text-accent-200">Newsletter</h3>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-paper/70">
              Seasonal maintenance reminders, rebate news and the occasional offer. A few emails a year, never more.
            </p>
          </div>
          <NewsletterForm inverse className="lg:max-w-xl" />
        </div>

        <div className="flex flex-col gap-3 border-t border-paper/10 py-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p>Serving the {site.serviceArea}.</p>
        </div>
      </Container>
    </footer>
  );
}
