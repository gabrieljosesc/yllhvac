import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { ServicesList } from "@/components/home/ServicesList";
import { Process } from "@/components/home/Process";
import { Network } from "@/components/home/Network";
import { Reviews } from "@/components/home/Reviews";
import { RecentWork } from "@/components/home/RecentWork";
import { CTA } from "@/components/site/CTA";
import { RebateBanner } from "@/components/rebates/RebateBanner";
import { JsonLd, organizationJsonLd } from "@/lib/jsonld";

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <Hero />
      <TrustBar />
      <RebateBanner />
      <ServicesList />
      <Process />
      <Network />
      <Reviews />
      <RecentWork />
      <CTA />
    </>
  );
}
