/**
 * Rebate, grant, financing and incentive programs shown on /rebates and in
 * the service-page callouts.
 *
 * Amounts and rules are set by the program operators and change without
 * notice. Everything here was checked against the official pages on
 * LAST_VERIFIED. Update the figures and the date together; the page shows it.
 *
 * TODO(client): confirm each amount and whether YLL files applications on the
 * customer's behalf (the copy currently says "we walk you through it").
 */

export const LAST_VERIFIED = "2026-12-22";

/** Extra option in the booking form so rebate enquiries are routed as leads. */
export const REBATE_SERVICE = { slug: "rebate-assessment", name: "Rebate assessment" } as const;

export type RebateStatus = "open" | "coming" | "closed";
export type RebateAudience = "homeowner" | "income" | "business";

export type RebateMeasure = {
  measure: string;
  amount: string;
  note?: string;
  /** Service pages that should show this measure in their rebate callout. */
  services?: string[];
};

export type RebateProgram = {
  slug: string;
  name: string;
  operator: string;
  level: "Federal" | "Ontario" | "Toronto";
  audience: RebateAudience;
  status: RebateStatus;
  summary: string;
  measures: RebateMeasure[];
  eligibility: string[];
  fineprint?: string;
  officialUrl: string;
  officialLabel: string;
};

export const audiences: { key: RebateAudience; eyebrow: string; title: string; lede: string }[] = [
  {
    key: "homeowner",
    eyebrow: "For homeowners",
    title: "Rebates and financing for any GTA home.",
    lede: "These apply regardless of income. Most homes qualify for at least one, and the Ontario and federal programs are expected to stack once the federal one opens.",
  },
  {
    key: "income",
    eyebrow: "If your household income qualifies",
    title: "Free upgrades, including a heat pump, for income-eligible homes.",
    lede: "Ontario runs two no-cost programs. Which one you use depends on how your home is heated. We can tell you in one call whether you are likely to qualify.",
  },
  {
    key: "business",
    eyebrow: "For businesses and landlords",
    title: "Incentives for rooftop units, commercial heat pumps and gas equipment.",
    lede: "Commercial programs pay per unit or a share of the project. Nearly all of them require approval before the equipment is ordered, so talk to us before a unit fails if you can.",
  },
];

export const rebatePrograms: RebateProgram[] = [
  // Homeowners -----------------------------------------------------------------
  {
    slug: "home-renovation-savings",
    name: "Home Renovation Savings",
    operator: "Enbridge Gas and Save on Energy, with the Province of Ontario",
    level: "Ontario",
    audience: "homeowner",
    status: "open",
    summary:
      "Ontario's main energy-efficiency rebate. It covers heat pumps, heat pump water heaters, smart thermostats and insulation, and it is the program most GTA homeowners qualify for.",
    measures: [
      {
        measure: "Cold-climate air-source heat pump",
        amount: "Up to $7,500",
        note: "$1,250 per ton of rated heating capacity. Homes heated with electricity, oil, propane or wood.",
        services: ["heat-pumps", "air-conditioning"],
      },
      {
        measure: "Cold-climate heat pump, natural-gas home",
        amount: "Up to $2,000",
        note: "$500 per ton for Enbridge Gas customers adding a heat pump to a gas furnace (hybrid system).",
        services: ["heat-pumps", "furnace-installation"],
      },
      {
        measure: "Ground-source (geothermal) heat pump",
        amount: "Up to $12,000",
        note: "$2,000 per ton. Enbridge Gas customers receive a flat $3,000.",
        services: ["heat-pumps"],
      },
      {
        measure: "Heat pump water heater",
        amount: "$500",
        note: "ENERGY STAR certified units, through the home-assessment stream.",
        services: ["water-heaters"],
      },
      {
        measure: "Smart thermostat",
        amount: "Up to $100",
        note: "Instant discount code at checkout. Enbridge lists $75 for gas customers.",
        services: ["furnace-installation", "maintenance"],
      },
      {
        measure: "Insulation and air sealing",
        amount: "Up to $7,700",
        note: "Attic, wall, foundation and floor insulation. Attic alone up to $1,250 with no assessment.",
      },
    ],
    eligibility: [
      "You own the home: detached, semi-detached, townhouse or mobile home on a permanent foundation.",
      "Gas-heated homes must have an active Enbridge Gas account. All other homes must be on the Ontario electricity grid.",
      "Heat pumps must be on Natural Resources Canada's qualified products list and installed by a participating contractor.",
      "Pre-approval is required before a heat pump is installed. Work done before approval is not eligible.",
    ],
    fineprint: "Rebates are paid to you by cheque after the work is verified. They are not deducted from the invoice. No end date is published.",
    officialUrl: "https://www.homerenovationsavings.ca/",
    officialLabel: "homerenovationsavings.ca",
  },
  {
    slug: "national-heat-pump-rebate",
    name: "National Heat Pump Rebate",
    operator: "Environment and Climate Change Canada",
    level: "Federal",
    audience: "homeowner",
    status: "coming",
    summary:
      "A $2 billion federal program for homes switching to a cold-climate heat pump. The online portal is expected to open in early 2027 and run to 2034. Heat pumps installed on or after 1 November 2026 can be claimed once it opens, so you do not have to wait to install.",
    measures: [
      {
        measure: "Cold-climate heat pump, household income above the median",
        amount: "$2,000",
        note: "Flat amount. One rebate per household.",
        services: ["heat-pumps", "air-conditioning"],
      },
      {
        measure: "Cold-climate heat pump, household income at or below the median",
        amount: "Up to $10,000",
        note: "Capped at the total project cost. Ontario thresholds (after-tax household income): $46,981 for one person, $92,884 for two, $119,850 for three, $146,217 for four, $158,202 for five or more.",
        services: ["heat-pumps"],
      },
    ],
    eligibility: [
      "You own the home. It can be your residence or a property you rent out. No geographic restrictions.",
      "Any current heating fuel qualifies: gas, electric, oil, propane, wood or an older heat pump. Replacing an air conditioner with a heat pump counts.",
      "The heat pump must be on the federal eligible product list, installed by an HVAC contractor, and sized to heat the whole home.",
      "The address must not have received Canada Greener Homes Grant or Oil to Heat Pump Affordability funding.",
      "Applications are made by the homeowner, not the contractor. Retroactive claims must be completed within six months of installation.",
    ],
    fineprint: "Program details are published but marked as subject to change until launch. No payments are made before the portal opens. Whether it combines with the Ontario rebate will be confirmed at launch.",
    officialUrl: "https://www.canada.ca/en/environment-climate-change/campaigns/one-million-home-energy-retrofits.html",
    officialLabel: "canada.ca",
  },
  {
    slug: "toronto-home-energy-loan",
    name: "Home Energy Loan Program",
    operator: "City of Toronto (BetterHomesTO)",
    level: "Toronto",
    audience: "homeowner",
    status: "open",
    summary:
      "Not a rebate but worth knowing about: fixed-rate City financing for energy upgrades in Toronto homes, repaid through your property tax bill over 5 to 20 years. It can be combined with the Ontario rebates above.",
    measures: [
      {
        measure: "Heat pumps, geothermal, furnaces, air conditioners, water heaters, insulation and more",
        amount: "Financing up to $125,000",
        note: "Or 10% of the home's assessed value, whichever is lower. Fixed rates set by the City each year, plus a 2% administration charge. The 20-year term is available for heat pump projects.",
        services: ["heat-pumps", "furnace-installation", "air-conditioning", "water-heaters"],
      },
    ],
    eligibility: [
      "Detached, semi-detached, row house, duplex, triplex or low-rise building up to three storeys and six units, with a Toronto postal code starting with M.",
      "All owners on title consent, and your mortgage lender may need to as well.",
      "Heat-pump-only projects do not need an EnerGuide assessment. Your contractor signs an installation attestation.",
    ],
    fineprint: "The City also offers free energy coaching with Toronto Hydro and a Furnace Upgrade Program for homes replacing an old furnace with a heat pump. Ask us or see BetterHomesTO.",
    officialUrl: "https://www.toronto.ca/services-payments/water-environment/environmental-grants-incentives/home-energy-loan-program-help/",
    officialLabel: "toronto.ca",
  },

  // Income-qualified ------------------------------------------------------------
  {
    slug: "energy-affordability-program",
    name: "Energy Affordability Program",
    operator: "Save on Energy (IESO), Province of Ontario",
    level: "Ontario",
    audience: "income",
    status: "open",
    summary:
      "Free energy-saving upgrades for income-eligible households, installed at no cost by the program's delivery agent. For homes heated with electricity or oil, that can include a cold-climate heat pump.",
    measures: [
      {
        measure: "Cold-climate air-source heat pump",
        amount: "Free",
        note: "Homes heated primarily with electricity or oil.",
        services: ["heat-pumps"],
      },
      { measure: "Programmable or smart thermostat", amount: "Free", note: "Electric or oil-heated homes.", services: ["maintenance"] },
      { measure: "Attic or basement insulation and draft proofing", amount: "Free" },
      { measure: "ENERGY STAR fridge, freezer, dehumidifier or window air conditioner", amount: "Free", note: "Where the existing appliance is old and inefficient." },
    ],
    eligibility: [
      "Before-tax household income last year up to $49,233 for one person, $69,625 for two, $85,271 for three, $98,464 for four, and higher limits for larger households.",
      "Or anyone in the household received Ontario Works, ODSP, GIS, the Ontario Electricity Support Program, LEAP or similar assistance in the past 12 months.",
      "You own, rent or lease the home and are named on the electricity account. Renters need the landlord's permission for installed measures.",
    ],
    fineprint: "The program chooses and installs the equipment through its own delivery agent, so YLL does not install under it directly. We will tell you if you are likely to qualify and point you to the application, because it is a better deal than anything we can quote.",
    officialUrl: "https://saveonenergy.ca/For-Your-Home/Programs-and-Rebates/Energy-Affordability-Program",
    officialLabel: "saveonenergy.ca",
  },
  {
    slug: "home-winterproofing-program",
    name: "Home Winterproofing Program",
    operator: "Enbridge Gas",
    level: "Ontario",
    audience: "income",
    status: "open",
    summary:
      "The gas-heated counterpart to the Energy Affordability Program: a free home energy assessment, then free insulation and draft proofing for income-eligible Enbridge Gas customers.",
    measures: [
      { measure: "Home energy assessment", amount: "Free" },
      { measure: "Attic, wall and basement insulation", amount: "Free" },
      { measure: "Draft proofing", amount: "Free" },
      { measure: "Smart thermostat", amount: "$75 off", note: "Through Enbridge's separate instant-rebate offer.", services: ["furnace-installation"] },
    ],
    eligibility: [
      "Your home is heated primarily by a natural gas furnace or boiler, with an Enbridge Gas account in your name.",
      "Income limits match the Energy Affordability Program, or someone in the household receives listed government assistance.",
      "Detached, semi-detached, townhouse, duplex, triplex or mobile home on a permanent foundation. Apartments and condos are not eligible.",
    ],
    fineprint: "Furnace or heat pump replacement is not part of this program. If your furnace is also due, the Home Renovation Savings rebates above still apply.",
    officialUrl: "https://www.enbridgegas.com/residential/rebates-energy-conservation/home-winterproofing-program",
    officialLabel: "enbridgegas.com",
  },

  // Business ------------------------------------------------------------------
  {
    slug: "save-on-energy-retrofit",
    name: "Retrofit Program",
    operator: "Save on Energy (IESO), Province of Ontario",
    level: "Ontario",
    audience: "business",
    status: "open",
    summary:
      "Ontario's electricity-savings incentive for commercial, industrial, institutional, multi-residential and agricultural buildings. Fixed per-unit amounts for listed equipment, or a custom incentive based on measured savings, up to half the eligible project cost.",
    measures: [
      { measure: "Unitary air-source heat pump", amount: "Up to $18,000 per unit", services: ["commercial", "heat-pumps"] },
      { measure: "Unitary air-conditioning unit", amount: "Up to $6,960 per unit", services: ["commercial", "air-conditioning"] },
      { measure: "Advanced rooftop unit controls", amount: "Up to $5,780 per unit", services: ["commercial"] },
      { measure: "Demand-control ventilation", amount: "Up to $7,000", note: "Kitchen systems. Interior spaces are paid at $27 per ton of cooling; parking garages up to $39,900.", services: ["commercial"] },
      { measure: "Packaged terminal heat pump or air conditioner", amount: "Up to $1,100 per unit", note: "Hotels, motels and suites." },
      { measure: "Custom projects", amount: "Up to 50% of eligible costs", note: "Calculated from verified kilowatt-hour and peak-demand savings.", services: ["commercial"] },
    ],
    eligibility: [
      "Owners or tenants (with the owner's consent) of commercial, industrial, municipal, institutional, multi-residential or agricultural buildings in Ontario.",
      "A pre-project application must be approved before equipment is ordered or installed. There is no grace period.",
      "Regional bonus incentives ended on 30 November 2026. The next program update is expected in spring 2027.",
    ],
    fineprint: "Save on Energy also runs a Peak Performance Program that pays commercial buildings for reducing HVAC load on peak-demand days. Ask us whether your building is a candidate.",
    officialUrl: "https://saveonenergy.ca/For-Business-and-Industry/Programs-and-incentives/Retrofit-Program",
    officialLabel: "saveonenergy.ca",
  },
  {
    slug: "enbridge-business-incentives",
    name: "Business energy incentives",
    operator: "Enbridge Gas",
    level: "Ontario",
    audience: "business",
    status: "open",
    summary:
      "Enbridge's commercial programs cover the gas side: per-unit incentives for listed equipment, custom funding for larger retrofits, and instant distributor discounts on condensing water heaters.",
    measures: [
      { measure: "Hybrid rooftop units, condensing make-up air units, ERVs and HRVs", amount: "Per-unit incentive", note: "Amounts are set per equipment type in Enbridge's prescriptive incentive schedule.", services: ["commercial"] },
      { measure: "Demand-control ventilation and kitchen ventilation", amount: "Per-unit incentive", services: ["commercial"] },
      { measure: "Condensing storage and tankless water heaters", amount: "Instant distributor discount", note: "Minimum 95% thermal efficiency. Applied at purchase, no application needed.", services: ["water-heaters", "commercial"] },
      { measure: "Custom retrofit projects", amount: "Up to 50% of project costs", note: "For projects not covered by a per-unit incentive.", services: ["commercial"] },
      { measure: "Affordable and multi-residential buildings", amount: "Per-unit incentive", note: "Separate program for social, affordable and market-rate multi-family buildings." },
    ],
    eligibility: [
      "Commercial or industrial Enbridge Gas account at the installation address.",
      "Equipment must meet the efficiency specification on Enbridge's qualified-products list.",
      "Programs may change or end without notice, so we confirm the current schedule when we quote.",
    ],
    officialUrl: "https://www.enbridgegas.com/business-industrial/incentives-conservation/programs-and-incentives",
    officialLabel: "enbridgegas.com",
  },
];

/** Programs people still search for. Listed so nobody waits on money that is gone. */
export const closedPrograms = [
  { name: "Canada Greener Homes Grant", note: "Closed. The final document deadline was 31 December 2025." },
  { name: "Canada Greener Homes Loan", note: "Closed to new applications." },
  { name: "Oil to Heat Pump Affordability", note: "Closed to new applications on 31 July 2026. Approved applicants have until 31 January 2027 to submit receipts." },
  { name: "Toronto Hydro Heat Pump Assistance", note: "Reached capacity within weeks of launch and is no longer taking applications." },
  { name: "Canada Greener Homes Affordability Program", note: "Open in six provinces but Ontario is not participating. Ontario residents use the Energy Affordability Program instead." },
];

export const rebateFaqs = [
  {
    q: "Is the rebate taken off my invoice?",
    a: "No. Ontario's Home Renovation Savings rebates and the coming federal rebate are paid to you after the installation is verified. You pay the invoice, then the program pays you. Anyone offering to deduct a government rebate from a quote is not following the program rules.",
  },
  {
    q: "Should I wait for the federal rebate before installing a heat pump?",
    a: "No. Heat pumps installed on or after 1 November 2026 can be claimed once the federal portal opens in early 2027, as long as the equipment is on the eligible list and you keep the receipts. Installing now and claiming later is exactly what the program allows.",
  },
  {
    q: "Do I need an energy audit first?",
    a: "Not for a heat pump, smart thermostat or attic insulation under Home Renovation Savings, and not for the federal rebate. The insulation and air-sealing bundle does require a before-and-after assessment by a registered energy advisor, and the program pays a $600 rebate toward it.",
  },
  {
    q: "Which heat pumps qualify?",
    a: "Cold-climate models on Natural Resources Canada's qualified products list for the Ontario rebate, and on the federal eligible product list for the national one. Every cold-climate heat pump we install is chosen from those lists, and we confirm the model number before we quote.",
  },
  {
    q: "Can I combine programs?",
    a: "Usually yes. The Ontario rebate can be combined with City of Toronto financing today. The federal government says some households will be able to combine its rebate with provincial programs and will confirm the rules at launch. We tell you what applies to your address when we assess the job.",
  },
  {
    q: "What if my income qualifies for the free programs?",
    a: "Then use them. The Energy Affordability Program and Home Winterproofing Program install at no cost through their own contractors, so we would not be doing the work, but a free heat pump beats any quote we can write. We will tell you honestly if you are likely to qualify.",
  },
  {
    q: "What does YLL do for me?",
    a: "We check your eligibility before you commit, pick equipment that qualifies, handle the contractor side of the pre-approval and walk you through your part of the application. For commercial jobs we prepare the pre-project application so the incentive is locked in before the equipment is ordered.",
  },
];

/** Measures from open or upcoming programs that apply to a given service page. */
export function rebatesForService(serviceSlug: string) {
  return rebatePrograms
    .filter((p) => p.status !== "closed")
    .flatMap((p) => p.measures.filter((m) => m.services?.includes(serviceSlug)).map((m) => ({ ...m, program: p })));
}

/** Headline figure for banners. Keep in sync with the biggest open heat pump rebate. */
export const headlineRebate = { amount: "$7,500", what: "cold-climate heat pumps", program: rebatePrograms[0] };
