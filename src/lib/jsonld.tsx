import { type Location } from "@/data/locations";
import { site } from "@/data/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD is static, author-controlled data.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function organizationJsonLd(locations: Location[]) {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    name: site.name,
    url: site.url,
    description: site.description,
    telephone: `+1-${site.phone}`,
    email: site.email,
    areaServed: site.serviceArea,
    openingHours: "Mo-Su 00:00-24:00",
    department: locations.map((l) => localBusinessJsonLd(l, false)),
  };
}

export function localBusinessJsonLd(l: Location, withContext = true) {
  const [street, cityPart, provincePostal] = l.address.split(", ");
  const [province, ...postal] = (provincePostal ?? "").split(" ");
  return {
    ...(withContext ? { "@context": "https://schema.org" } : {}),
    "@type": "HVACBusiness",
    name: l.name,
    parentOrganization: { "@type": "Organization", name: site.name, url: site.url },
    url: `${site.url}/locations/${l.slug}`,
    sameAs: [l.website, l.mapsUrl],
    telephone: `+1-${l.phone}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: street,
      addressLocality: cityPart,
      addressRegion: province,
      postalCode: postal.join(" "),
      addressCountry: "CA",
    },
    geo: { "@type": "GeoCoordinates", latitude: l.lat, longitude: l.lng },
    openingHours: "Mo-Su 00:00-24:00",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: l.rating,
      reviewCount: l.reviews,
      bestRating: 5,
    },
    image: `${site.url}${l.hero.src}`,
  };
}
