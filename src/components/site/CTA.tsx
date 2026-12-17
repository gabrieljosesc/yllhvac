import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/site";

export function CTA({
  title = "Tell us what is wrong. We will tell you what it takes.",
  body = `Book online in under a minute, or call ${site.phone}. Emergency service is available around the clock across all ten locations.`,
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div className="panel-ink relative overflow-hidden rounded-[var(--radius-lg)] px-7 py-14 sm:px-12 lg:px-16 lg:py-20">
          <div className="relative z-10 max-w-[40rem]">
            <p className="eyebrow text-accent-200">Get started</p>
            <h2 className="display-lg mt-5 text-balance text-paper">{title}</h2>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-paper/70">{body}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact" size="lg">
                Book a service <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href={site.phoneHref} variant="inverse" size="lg">
                Call {site.phone}
              </ButtonLink>
            </div>
          </div>
          <svg className="absolute -right-10 -top-10 h-[22rem] w-[22rem] text-paper/[0.05]" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M20 65l30-30 30 30" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M30 80h40" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          </svg>
        </div>
      </Container>
    </section>
  );
}
