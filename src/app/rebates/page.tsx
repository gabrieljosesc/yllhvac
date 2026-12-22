import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { CTA } from "@/components/site/CTA";
import { StatusBadge } from "@/components/rebates/StatusBadge";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { JsonLd } from "@/lib/jsonld";
import { LAST_VERIFIED, REBATE_SERVICE, audiences, closedPrograms, rebateFaqs, rebatePrograms } from "@/data/rebates";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Rebates & grants",
  description:
    "Every federal, Ontario and City of Toronto rebate, grant, free-upgrade program and incentive for heat pumps, furnaces, water heaters, insulation and commercial HVAC, including what is coming in 2027.",
};

const steps = [
  { title: "We check what you qualify for", body: "Your heating fuel, your utility and your address decide which programs apply. We confirm it before you commit to anything." },
  { title: "We get pre-approval first", body: "Ontario's heat pump rebate requires approval before installation. We choose equipment from the qualified list and handle the contractor side of the paperwork." },
  { title: "You get the cheque", body: "Rebates are paid to you after the work is verified. We walk you through your part of the application and the post-install documents." },
];

const verifiedDate = new Date(`${LAST_VERIFIED}T12:00:00Z`).toLocaleDateString("en-CA", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function RebatesPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: rebateFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <PageHero
        eyebrow="Rebates & grants"
        title="Government money for the equipment you were going to buy anyway."
        lede="Ottawa, Queen's Park and City Hall all pay people to install efficient heating and cooling. We work with every program there is, including the ones not open yet, and we tell you which apply to your home or building before you spend a dollar."
        image={{ src: "/images/locations/richmond-hill/06.jpg", width: 944, height: 872, alt: "Bosch cold-climate heat pump outdoor unit installed beside a home" }}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={`/contact?service=${REBATE_SERVICE.slug}`} size="lg">
            Book a rebate assessment <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="#programs" variant="ghost" size="lg">
            See the programs
          </ButtonLink>
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {audiences.map((a) => (
            <li key={a.key}>
              <a href={`#${a.key}`} className="text-ink-500 underline decoration-line underline-offset-4 hover:text-ink hover:decoration-accent">{a.eyebrow}</a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-mute">
          Amounts checked against the official program pages on {verifiedDate}.
        </p>
      </PageHero>

      <section id="programs" className="scroll-mt-24 py-16 lg:py-24">
        <Container>
          <SectionHeading eyebrow="Programs" title="Everything on the table, from three levels of government." lede="Amounts are the maximum each program publishes. Your figure depends on the equipment, your home and your utility. We confirm the exact number before you decide." />

          {audiences.map((a) => {
            const group = rebatePrograms.filter((p) => p.audience === a.key);
            if (group.length === 0) return null;
            return (
              <div key={a.key} id={a.key} className="mt-16 scroll-mt-24 first:mt-12">
                <div className="max-w-[42rem] border-t border-line pt-8">
                  <p className="eyebrow">{a.eyebrow}</p>
                  <h3 className="display-md mt-3 text-balance text-ink">{a.title}</h3>
                  <p className="mt-3 text-[1rem] leading-relaxed text-ink-500">{a.lede}</p>
                </div>
                <div className="mt-8 space-y-6">
                  {group.map((p, i) => (
                    <Reveal as="article" key={p.slug} delay={i * 60} className="rounded-[var(--radius-lg)] border border-line bg-white shadow-[var(--shadow-card)]">
                      <div className="grid grid-cols-1 gap-8 p-7 sm:p-9 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <StatusBadge status={p.status} />
                            <span className="rounded-full bg-bone px-2.5 py-1 text-xs font-semibold text-ink-500 ring-1 ring-inset ring-line">{p.level}</span>
                          </div>
                          <h4 className="display-md mt-4 text-ink">{p.name}</h4>
                          <p className="mt-1 text-sm text-mute">{p.operator}</p>
                          <p className="mt-5 text-[1rem] leading-relaxed text-ink-500">{p.summary}</p>
                          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-mute">Who qualifies</p>
                          <ul className="mt-3 space-y-2.5">
                            {p.eligibility.map((e) => (
                              <li key={e} className="flex gap-3 text-[0.9375rem] text-ink">
                                <Check className="mt-1 h-4 w-4 shrink-0 text-accent-600" />
                                {e}
                              </li>
                            ))}
                          </ul>
                          <a href={p.officialUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
                            Official program page: {p.officialLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>

                        <div>
                          <div className="rounded-[var(--radius-md)] border border-line bg-paper">
                            <table className="w-full text-left">
                              <caption className="sr-only">Amounts under {p.name}</caption>
                              <tbody className="divide-y divide-line">
                                {p.measures.map((m) => (
                                  <tr key={m.measure} className="align-top">
                                    <th scope="row" className="px-5 py-4 font-normal">
                                      <span className="block text-[0.9375rem] font-medium text-ink">{m.measure}</span>
                                      {m.note && <span className="mt-1 block text-sm leading-relaxed text-mute">{m.note}</span>}
                                    </th>
                                    <td className="num px-5 py-4 text-right text-[1.0625rem] font-medium text-accent-600 sm:whitespace-nowrap">{m.amount}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          {p.fineprint && <p className="mt-4 text-sm leading-relaxed text-mute">{p.fineprint}</p>}
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}

          <div className="mt-16 rounded-[var(--radius-md)] border border-line bg-bone/50 p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mute">Closed or not available in Ontario</p>
            <p className="mt-2 text-sm text-mute">Still advertised on some websites. None of these will pay for a GTA project today.</p>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {closedPrograms.map((c) => (
                <li key={c.name} className="text-[0.9375rem]">
                  <span className="font-medium text-ink">{c.name}.</span> <span className="text-mute">{c.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-bone/50 py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHeading eyebrow="How it works with YLL" title="Three steps, and we do the fiddly ones." lede="Rebate programs have rules about timing, equipment and paperwork. Getting one wrong forfeits the money. This is how we keep that from happening." />
            <ol className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 70} className="rounded-[var(--radius-md)] border border-line bg-paper p-6">
                  <span className="num text-sm text-accent-600">0{i + 1}</span>
                  <h3 className="display-sm mt-3 text-ink">{s.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-mute">{s.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading eyebrow="Common questions" title="The things people ask before they book." />
              <div className="mt-8 rounded-[var(--radius-md)] border border-line bg-white p-6 shadow-[var(--shadow-card)]">
                <p className="eyebrow">Rebate updates by email</p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-mute">
                  Programs open, close and change their amounts a few times a year. We send a short note when one that matters to GTA homeowners moves.
                </p>
                <NewsletterForm className="mt-5" />
              </div>
            </div>
            <dl className="divide-y divide-line border-y border-line">
              {rebateFaqs.map((f) => (
                <div key={f.q} className="py-7">
                  <dt className="display-sm text-ink">{f.q}</dt>
                  <dd className="mt-3 max-w-[40rem] text-[1rem] leading-relaxed text-ink-500">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-12 max-w-[48rem] text-sm leading-relaxed text-mute">
            Program rules and amounts are set by the program operators and can change without notice. This page is a summary, not an offer, and was last checked on {verifiedDate}. Call{" "}
            <a href={site.phoneHref} className="num text-ink underline decoration-line underline-offset-4 hover:decoration-accent">{site.phone}</a> or{" "}
            <Link href={`/contact?service=${REBATE_SERVICE.slug}`} className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent">book an assessment</Link> to confirm what applies to your home.
          </p>
        </Container>
      </section>

      <CTA title="Find out what your house qualifies for before you buy." body="A rebate assessment is free and takes a phone call. We check your fuel, your utility and your equipment options, then give you real numbers." />
    </>
  );
}
