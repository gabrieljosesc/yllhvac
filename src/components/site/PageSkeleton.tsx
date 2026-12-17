import { Container } from "@/components/ui/Container";

/** Fallback shown for the instant between navigation and the page streaming in. */
export function PageSkeleton() {
  return (
    <div className="border-b border-line" aria-hidden="true">
      <Container wide>
        <div className="grid grid-cols-1 gap-10 pb-14 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-20 lg:pt-16">
          <div className="animate-pulse">
            <div className="h-3 w-40 rounded bg-bone" />
            <div className="mt-6 h-14 w-3/4 rounded bg-bone" />
            <div className="mt-3 h-14 w-1/2 rounded bg-bone" />
            <div className="mt-8 h-4 w-2/3 rounded bg-bone" />
            <div className="mt-2 h-4 w-1/2 rounded bg-bone" />
          </div>
          <div className="aspect-[4/3] animate-pulse rounded-[var(--radius-lg)] bg-bone lg:aspect-[5/4]" />
        </div>
      </Container>
    </div>
  );
}
