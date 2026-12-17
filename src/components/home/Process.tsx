import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    title: "A real person answers",
    body: "Call any of our ten lines, day or night, and you speak to a dispatcher who can see every technician's schedule. No call centre, no callback queue.",
  },
  {
    title: "Measured, not guessed",
    body: "We size equipment from a heat-loss or cooling-load calculation of your home, not from the label on the old unit. It is the difference between fifteen quiet years and five noisy ones.",
  },
  {
    title: "Installed like it is our own house",
    body: "Level pads, insulated linesets, sealed ducts, labelled shut-offs. Our photo galleries are unedited because the work does not need editing.",
  },
  {
    title: "Still here afterwards",
    body: "Written warranty, a maintenance reminder each season and the same local number if anything is ever wrong.",
  },
];

export function Process() {
  return (
    <section className="border-y border-line bg-bone/50 py-20 lg:py-28">
      <Container>
        <SectionHeading eyebrow="How we work" title="Four things every one of our teams does the same way." />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80} className="bg-paper p-7 lg:p-8">
              <span className="num block text-4xl text-accent">0{i + 1}</span>
              <h3 className="display-sm mt-8 text-ink">{s.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-mute">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
