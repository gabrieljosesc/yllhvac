import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How YLL Heating & Cooling collects, uses and protects the information you share with us.",
};

export default function PrivacyPage() {
  return (
    <section className="py-12 lg:py-20">
      <Container>
        <div className="max-w-[44rem]">
          <p className="eyebrow">Privacy</p>
          <h1 className="display-lg mt-5 text-ink">Privacy policy</h1>
          <p className="mt-3 text-sm text-mute">Last updated 8 December 2026</p>

          <div className="prose-yll mt-10 space-y-8 text-[1.0625rem] leading-[1.75] text-ink-500">
            <Block title="What we collect">
              When you book a service or request a quote we collect your name, phone number and, if you provide them, your email address, postal code and a description of the problem. We also record which page the request came from so we can route it to the right local team.
            </Block>
            <Block title="How we use it">
              We use this information to contact you about your request, schedule and perform the work, send warranty and maintenance reminders, and keep records required by law. We do not sell or rent your information to anyone.
            </Block>
            <Block title="Newsletter">
              If you subscribe to our newsletter we store your email address, the date and the exact consent wording you agreed to, as required by Canada&rsquo;s anti-spam legislation. We send a few emails a year about seasonal maintenance, rebate programs and offers. Every email includes an unsubscribe link, and you can also unsubscribe at any time by emailing {site.email}.
            </Block>
            <Block title="Where it is stored">
              Requests are stored in a secured database hosted by Supabase with access restricted to YLL dispatch and administrative staff. Website traffic analytics are collected in aggregate using Google Analytics.
            </Block>
            <Block title="Your choices">
              You can ask us to correct or delete the information we hold about you at any time by emailing {site.email}. Where we are required to keep records of completed work for warranty or regulatory reasons, we will tell you.
            </Block>
            <Block title="Contact">
              Questions about this policy can be sent to {site.email} or to any of our ten locations.
            </Block>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="display-sm text-ink">{title}</h2>
      <p className="mt-3">{children}</p>
    </section>
  );
}
