export type Service = {
  slug: string;
  name: string;
  short: string;
  eyebrow: string;
  intro: string;
  body: string[];
  bullets: string[];
  image: { src: string; width: number; height: number; alt: string };
  secondary: { src: string; width: number; height: number; alt: string };
};

export const services: Service[] = [
  {
    slug: "furnace-installation",
    name: "Furnace installation & repair",
    short: "High-efficiency gas furnaces, sized to the house and installed to code.",
    eyebrow: "Heating",
    intro:
      "A furnace is the most-used appliance in an Ontario home. We size it properly, install it cleanly and commission it so it runs quietly for the next fifteen winters.",
    body: [
      "Every installation starts with a heat-loss calculation rather than a guess from the old unit's nameplate. Oversized furnaces short-cycle, wear out early and leave rooms uneven. We size for the house as it is today, including any insulation or window upgrades you have made.",
      "Our teams install Carrier, Lennox, York, Rheem and Daikin equipment, with two-stage and modulating options for homes that want quieter, more even heat. Venting, gas lines and condensate are routed to code and inspected before we leave.",
      "Same-day repair is available across all ten locations. If your furnace is more than fifteen years old and facing a major repair, we will give you an honest comparison of repair versus replacement, with real numbers.",
    ],
    bullets: [
      "Heat-loss calculation on every install",
      "Two-stage and modulating high-efficiency models",
      "Same-day diagnostics and repair",
      "TSSA-licensed gas technicians",
      "Ten-year parts warranties available",
    ],
    image: { src: "/images/locations/downtown-toronto/11.jpg", width: 1096, height: 1600, alt: "Newly installed high-efficiency furnace in a Toronto basement" },
    secondary: { src: "/images/locations/pickering/11.jpg", width: 1261, height: 1600, alt: "Furnace with humidifier and new ductwork" },
  },
  {
    slug: "air-conditioning",
    name: "Air conditioning",
    short: "Central air and ductless systems that keep up with a GTA July.",
    eyebrow: "Cooling",
    intro:
      "From central systems for detached homes to ductless units for condos and additions, we install air conditioning that is matched to the space and placed where it is quiet.",
    body: [
      "Cooling load depends on orientation, glazing and insulation as much as square footage. We calculate it, then recommend a system that holds temperature on the hottest afternoon without short-cycling on a mild one.",
      "Condensers are set on proper pads, lines are insulated and routed discreetly, and refrigerant charge is verified with gauges rather than assumed. Our photo galleries show the kind of finish you can expect.",
      "For homes without ductwork, or for a single hot room, ductless mini-splits from Daikin, Midea and Bosch give precise control with very low noise.",
    ],
    bullets: [
      "Central and ductless systems",
      "Load calculation and proper sizing",
      "Clean, level pad and lineset installs",
      "Spring tune-ups and refrigerant checks",
      "Emergency repair in heat waves",
    ],
    image: { src: "/images/locations/east-york/11.jpg", width: 1244, height: 1065, alt: "Two new air conditioning condensers beside a home" },
    secondary: { src: "/images/locations/etobicoke/01.jpg", width: 1290, height: 1183, alt: "Central air conditioner condenser on a pad" },
  },
  {
    slug: "heat-pumps",
    name: "Heat pumps",
    short: "Cold-climate heat pumps that heat and cool from a single outdoor unit.",
    eyebrow: "Heating & cooling",
    intro:
      "Modern cold-climate heat pumps deliver efficient heat well below freezing and double as your air conditioner in summer. We install hundreds across the GTA every year.",
    body: [
      "A heat pump moves heat instead of making it, which is why it can deliver three units of heat for every unit of electricity. Paired with your existing furnace as a hybrid system, or installed as a full replacement, it cuts running costs and emissions.",
      "We install cold-climate rated units from Bosch, Daikin, Midea and Lennox and configure the changeover point so the system always runs on the cheapest fuel for the weather.",
      "Our teams handle rebate paperwork where programs are available and will tell you plainly whether a heat pump makes financial sense for your home before you commit.",
    ],
    bullets: [
      "Cold-climate rated equipment",
      "Hybrid (dual-fuel) and all-electric setups",
      "Ductless and ducted options",
      "Rebate guidance and paperwork",
      "Quiet, vibration-isolated mounts",
    ],
    image: { src: "/images/locations/richmond-hill/06.jpg", width: 944, height: 872, alt: "Bosch cold-climate heat pump outdoor unit" },
    secondary: { src: "/images/locations/newmarket/05.jpg", width: 1290, height: 1388, alt: "Daikin heat pump outdoor unit on a stand" },
  },
  {
    slug: "water-heaters",
    name: "Water heaters",
    short: "Tank and tankless replacements, usually installed the same day.",
    eyebrow: "Hot water",
    intro:
      "When a tank fails it rarely gives notice. We stock common sizes and can usually replace a water heater the same day, or upgrade you to an on-demand tankless unit.",
    body: [
      "We install power-vent and direct-vent tanks from Rheem and Bradford White, and tankless units from Navien and Rinnai for homes that want endless hot water and a smaller footprint.",
      "Every install includes new supply lines, a proper drain pan where required, expansion tank if your home has a backflow preventer, and a gas-line inspection.",
      "If you are renting a tank, we will walk you through what it actually costs over its life compared with owning.",
    ],
    bullets: [
      "Same-day tank replacement",
      "Tankless upgrades",
      "Rental buy-out advice",
      "Code-compliant venting and relief",
      "Disposal of the old unit included",
    ],
    image: { src: "/images/locations/vaughan/09.jpg", width: 1230, height: 1434, alt: "Newly installed gas water heater" },
    secondary: { src: "/images/locations/richmond-hill/05.jpg", width: 1290, height: 1294, alt: "Water heater and furnace installation" },
  },
  {
    slug: "maintenance",
    name: "Maintenance & tune-ups",
    short: "Seasonal service that catches small faults before they become winter emergencies.",
    eyebrow: "Protection",
    intro:
      "A furnace or air conditioner that is cleaned and checked every year lasts longer, uses less energy and almost never fails on the coldest night.",
    body: [
      "Our tune-up follows a fixed checklist: burners, heat exchanger inspection, blower, ignition, safety controls, refrigerant pressures, electrical connections and filter condition. You get a written report with photos.",
      "Maintenance plan members get priority scheduling, no overtime charges and a discount on repairs. For landlords and property managers we coordinate access and keep per-unit records.",
      "If something is found, we tell you what it is, what it costs and whether it can wait.",
    ],
    bullets: [
      "Written report with photos",
      "Priority scheduling for members",
      "No overtime charges for members",
      "Multi-unit and landlord plans",
      "Filter and humidifier service",
    ],
    image: { src: "/images/locations/oshawa/10.jpg", width: 1290, height: 1288, alt: "Technician servicing an air conditioning condenser" },
    secondary: { src: "/images/locations/north-york/03.jpg", width: 828, height: 820, alt: "Service tools beside an outdoor condenser" },
  },
  {
    slug: "commercial",
    name: "Commercial & rooftop",
    short: "Rooftop units, make-up air and crane lifts for retail, office and light industrial.",
    eyebrow: "Commercial",
    intro:
      "Our commercial crews replace and service rooftop units across the GTA, including crane lifts, curb adapters and the duct runs that connect them.",
    body: [
      "We handle package rooftop units from 3 to 25 tons, make-up air units, exhaust and ductwork for retail plazas, restaurants, offices and warehouses.",
      "Crane lifts are planned with the property manager, scheduled off-hours where needed and completed with minimal disruption to tenants. Our galleries include recent lifts in Pickering and Vaughan.",
      "Service contracts cover quarterly filter changes, seasonal checks and 24-hour emergency response with a named technician for your building.",
    ],
    bullets: [
      "Rooftop unit replacement and crane lifts",
      "Make-up air and exhaust",
      "Sheet-metal ductwork fabrication",
      "Quarterly service contracts",
      "24-hour emergency response",
    ],
    image: { src: "/images/locations/pickering/08.jpg", width: 1093, height: 1600, alt: "Crane lifting a rooftop unit onto a commercial building" },
    secondary: { src: "/images/locations/oshawa/11.jpg", width: 1200, height: 1600, alt: "Technician servicing a rooftop unit" },
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
