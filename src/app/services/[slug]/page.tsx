import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/site/PageSkeleton";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/site/PageHero";
import { CTA } from "@/components/site/CTA";
import { RebateCallout } from "@/components/rebates/RebateCallout";
import { services, serviceBySlug } from "@/data/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return {
    title: s.name,
    description: s.intro,
    openGraph: { images: [{ url: s.image.src, alt: s.image.alt }] },
  };
}

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ServicePageContent params={params} />
    </Suspense>
  );
}

async function ServicePageContent({ params }: { params: PageProps<"/services/[slug]">["params"] }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();

  const others = services.filter((o) => o.slug !== s.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.name} lede={s.intro} image={s.image}>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={`/contact?service=${s.slug}`} size="lg">
            Book this service <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="/locations" variant="ghost" size="lg">
            Call your local team
          </ButtonLink>
        </div>
      </PageHero>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <div className="max-w-[40rem]">
              {s.body.map((p, i) => (
                <p key={i} className={`text-[1.0625rem] leading-[1.75] text-ink-500 ${i ? "mt-6" : "first-letter:font-display first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-ink"}`}>
                  {p}
                </p>
              ))}
            </div>
            <aside className="lg:pl-4">
              <div className="rounded-[var(--radius-md)] border border-line bg-white p-7 shadow-[var(--shadow-card)]">
                <p className="eyebrow">What is included</p>
                <ul className="mt-5 space-y-3">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-[0.9375rem] text-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <RebateCallout serviceSlug={s.slug} />
              <figure className="photo mt-6 aspect-[4/5] rounded-[var(--radius-md)]">
                <Image src={s.secondary.src} alt={s.secondary.alt} width={s.secondary.width} height={s.secondary.height} sizes="(min-width: 1024px) 36vw, 100vw" className="!h-full !w-full object-cover" />
              </figure>
            </aside>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-16">
        <Container>
          <p className="eyebrow">Related services</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="group block rounded-[var(--radius-md)] border border-line p-6 transition-colors hover:border-ink">
                  <p className="display-sm text-ink group-hover:text-accent-600">{o.name}</p>
                  <p className="mt-2 text-sm text-mute">{o.short}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CTA title={`Ready to talk about ${s.name.toLowerCase()}?`} />
    </>
  );
}
