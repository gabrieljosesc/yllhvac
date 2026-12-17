const brands = ["Carrier", "Lennox", "York", "Rheem", "Daikin", "Bosch", "Midea", "Navien", "Bradford White", "Goodman"];

/** Manufacturers that appear in the client's installation photos. */
export function TrustBar() {
  const row = [...brands, ...brands];
  return (
    <section aria-label="Equipment we install" className="border-y border-line bg-bone/60">
      <div className="relative overflow-hidden py-5">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-paper to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-paper to-transparent" />
        <div className="marquee flex w-max items-center gap-14 whitespace-nowrap">
          <span className="eyebrow pl-8">Equipment we install</span>
          {row.map((b, i) => (
            <span key={i} className="font-display text-xl text-ink-500" aria-hidden={i >= brands.length}>
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
