export const site = {
  name: "YLL Heating & Cooling",
  shortName: "YLL",
  tagline: "Heating, cooling and air quality for the Greater Toronto Area.",
  description:
    "YLL Heating & Cooling is the company behind ten locally trusted HVAC teams across the GTA, from Oshawa to Newmarket. Furnaces, air conditioning, heat pumps and water heaters, installed and serviced 24 hours a day.",
  // TODO(client): confirm the production domain before launch.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://yllheatingandcooling.ca",
  email: "info@yllheatingandcooling.ca",
  phone: "437-320-1704",
  phoneHref: "tel:+14373201704",
  founded: 2015, // TODO(client): confirm
  hours: "Open 24 hours, 7 days a week",
  serviceArea: "Greater Toronto Area, Durham Region and York Region",
} as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/rebates", label: "Rebates" },
  { href: "/locations", label: "Locations" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
