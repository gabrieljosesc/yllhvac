import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-24 lg:py-40">
      <Container>
        <div className="max-w-[36rem]">
          <p className="eyebrow">404</p>
          <h1 className="display-lg mt-5 text-ink">That page has gone cold.</h1>
          <p className="lede mt-5">The link may be out of date. Try one of these instead.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/">Home</ButtonLink>
            <ButtonLink href="/locations" variant="ghost">Locations</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">Book a service</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
