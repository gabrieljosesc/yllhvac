/**
 * Rebate and grant programs shown on /rebates and in the service-page callouts.
 *
 * Amounts and rules are set by the program operators and change without notice.
 * Everything here was checked against the official pages on LAST_VERIFIED.
 * Update the figures and the date together; the page shows the date.
 *
 * TODO(client): confirm each amount and whether YLL files applications on the
 * customer's behalf (the copy currently says "we walk you through it").
 */

export const LAST_VERIFIED = "2026-12-22";

/** Extra option in the booking form so rebate enquiries are routed as leads. */
export const REBATE_SERVICE = { slug: "rebate-assessment", name: "Rebate assessment" } as const;

export type RebateStatus = "open" | "coming" | "closed";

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
  status: RebateStatus;
  summary: string;
  measures: RebateMeasure[];
  eligibility: string[];
  fineprint?: string;
  officialUrl: string;
  officialLabel: string;
};

export const rebatePrograms: RebateProgram[] = [
  {
    slug: "home-renovation-savings",
    name: "Home Renovation Savings",
    operator: "Enbridge Gas and Save on Energy, with the Province of Ontario",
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
    fineprint: "Rebates are paid to you by cheque after the work is verified. They are not deducted from the invoice.",
    officialUrl: "https://www.homerenovationsavings.ca/",
    officialLabel: "homerenovationsavings.ca",
  },
  {
    slug: "national-heat-pump-rebate",
    name: "National Heat Pump Rebate",
    operator: "Government of Canada",
    status: "coming",
    summary:
      "Announced in October 2026 as a $2 billion, eight-year federal program for households switching to electric heat pumps. The government says approvals will come through an online portal within 24 hours, with no energy audit.",
    measures: [
      {
        measure: "Electric heat pump",
        amount: "To be announced",
        note: "Amounts and the launch date have not been published. We will update this page the day they are.",
        services: ["heat-pumps"],
      },
    ],
    eligibility: [
      "Aimed at homes heating with oil, propane, electric baseboards or an older furnace.",
      "Detailed eligibility has not been published yet.",
    ],
    officialUrl:
      "https://www.canada.ca/en/environment-climate-change/news/2026/10/the-government-of-canada-is-supporting-new-measures-to-lower-energy-costs-and-reduce-emissions.html",
    officialLabel: "Government of Canada announcement",
  },
  {
    slug: "toronto-home-energy-loan",
    name: "Home Energy Loan Program",
    operator: "City of Toronto",
    status: "open",
    summary:
      "Not a rebate but worth knowing about: low-interest financing for energy upgrades in Toronto homes, repaid over time through your property tax bill. It can be combined with the Ontario rebates above.",
    measures: [
      {
        measure: "Heat pumps, furnaces, water heaters, insulation and more",
        amount: "Financing up to $125,000",
        note: "Toronto addresses only. Terms are set by the City.",
        services: ["heat-pumps", "furnace-installation", "water-heaters"],
      },
    ],
    eligibility: ["You own a detached, semi-detached or row house within the City of Toronto.", "Property taxes are in good standing."],
    officialUrl: "https://www.toronto.ca/services-payments/water-environment/environmental-grants-incentives/home-energy-loan-program-help/",
    officialLabel: "toronto.ca",
  },
];

/** Programs people still search for. Listed so nobody waits on money that is gone. */
export const closedPrograms = [
  { name: "Canada Greener Homes Grant", note: "Closed. The final document deadline was 31 December 2025." },
  { name: "Canada Greener Homes Loan", note: "Closed to new applications." },
  { name: "Oil to Heat Pump Affordability", note: "Closed to new applications on 31 July 2026. Approved applicants have until 31 January 2027 to submit receipts." },
  { name: "Toronto Hydro Heat Pump Assistance", note: "Reached capacity within weeks of launch and is no longer taking applications." },
];

export const rebateFaqs = [
  {
    q: "Is the rebate taken off my invoice?",
    a: "No. Ontario's Home Renovation Savings rebates are paid to you by cheque after the installation is verified. You pay the invoice, then the program pays you. Anyone offering to deduct a government rebate from a quote is not following the program rules.",
  },
  {
    q: "Do I need an energy audit first?",
    a: "Not for a heat pump, smart thermostat or attic insulation under Home Renovation Savings. The insulation and air-sealing bundle does require a before-and-after assessment by a registered energy advisor, and the program pays a $600 rebate toward it.",
  },
  {
    q: "Which heat pumps qualify?",
    a: "Cold-climate models on Natural Resources Canada's qualified products list. Every cold-climate heat pump we install is chosen from that list, and we confirm the model number against it before we quote.",
  },
  {
    q: "Can I combine programs?",
    a: "Usually yes. The Ontario rebate can be combined with City of Toronto financing, and the federal rebate is expected to stack with provincial programs once it launches. We will tell you what applies to your address when we assess the job.",
  },
  {
    q: "What does YLL do for me?",
    a: "We check your eligibility before you commit, pick equipment that qualifies, handle the contractor side of the pre-approval and walk you through your part of the application. We also tell you plainly when a rebate does not make a project worth it.",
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
