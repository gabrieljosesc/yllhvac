# YLL Heating & Cooling — Main Company Website

**Project plan and phase breakdown** · Prepared 8 December 2026

---

## 1. Context

YLL Heating & Cooling is the parent company behind ten locally-branded HVAC
operations across the Greater Toronto Area. Each brand has its own Google
Business Profile, phone line and micro-site, and has built a strong local
review base. There is currently no parent-brand website that ties the
network together.

The main site has two jobs:

1. **Be the credible "head office" presence** that the local brands can point
   back to, so a customer who finds Vaughan HVAC or East York HVAC can see a
   substantial company behind the name.
2. **Convert directly.** A homeowner or property manager landing on the main
   site should be able to book a service call, request a quote or call the
   nearest branch in one or two taps.

### The brand network (as of 8 Dec 2026, from Google Business Profiles)

| Brand | Area | Rating | Reviews | Phone |
|---|---|---|---|---|
| Downtown Toronto HVAC | Toronto (Leslieville / East End) | 4.9 | 103 | 289-724-2513 |
| HVAC Newmarket | Newmarket | 4.9 | 72 | 647-584-3475 |
| East York HVAC | East York | 5.0 | 60 | 647-494-8490 |
| Vaughan HVAC | Vaughan | 5.0 | 53 | 647-250-9514 |
| Pickering HVAC | Pickering | 4.9 | 41 | 289-460-4263 |
| Richmond Hill HVAC | Richmond Hill | 5.0 | 26 | 647-788-2487 |
| Toronto Heating & Cooling | Toronto (Downtown Core) | 5.0 | 21 | 647-371-0340 |
| Etobicoke HVAC | Etobicoke | 5.0 | 18 | 437-494-9312 |
| Oshawa HVAC | Oshawa | 5.0 | 11 | 289-906-2662 |
| North York Heating & Cooling | North York | 5.0 | 11 | 647-951-0827 |

**Network totals: 10 locations · 416 reviews · 4.96 average rating · all listed as open 24 hours.**

Photos from all ten profiles (108 images) have been collected and are
available for use across the site.

---

## 2. Technical approach

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 16 (App Router) + TypeScript** | Server-rendered pages for SEO, fast static delivery, first-class image optimisation. |
| Styling | **Tailwind CSS v4** with a custom design-token layer | Fast to iterate, but every colour, radius and type size is defined once so the site reads as a deliberate brand, not a template. |
| Backend | **Supabase** (Postgres + Row Level Security) | Stores leads, booking requests, locations and reviews. Gives the client a dashboard without building an admin panel. |
| Hosting | **Vercel** (recommended) | Zero-config Next.js hosting, preview URLs for every change, edge caching. |
| Analytics | GA4 + Google Tag Manager | Call-tracking and form-conversion events per location. |

### Data model (Supabase)

- `locations` — the ten brands: name, slug, address, phone, website, Google
  Maps URL, rating, review count, lat/lng, hero image.
- `leads` — every form submission: name, phone, email, postal code, service
  type, message, preferred location, source page, UTM fields, status.
- `services` — the service catalogue (furnace, AC, heat pump, water heater,
  duct cleaning, maintenance plans) with copy and imagery.
- `reviews` — curated testimonials, linked to a location.

Public pages read from static data at build time (fast, no DB round-trip);
only the lead form writes to Supabase, via a server action with validation.

---

## 3. Design direction

The brief is "ultra proper, premium, modern, and must not look AI-generated".
In practice that means:

- **A real typographic identity.** A display serif for headlines paired with a
  clean grotesk for UI and body copy. Large, confident headings with tight
  tracking; generous whitespace.
- **A restrained palette.** Deep navy/ink as the anchor, warm off-white
  backgrounds, a single warm accent (brass/amber) used sparingly for calls to
  action. No gradients-on-everything, no glassmorphism, no stock "blue tech"
  look.
- **Photography-led.** The client's own job-site photos (real furnaces, real
  installs, real vans) are the hero content. They are treated editorially:
  large crops, consistent colour grading via CSS, captions.
- **Editorial layout rhythm.** Asymmetric grids, numbered sections, a sticky
  "Book a service" bar on mobile, and a locations map that doubles as the
  brand-network story.
- **Motion with intent.** Subtle reveal-on-scroll and hover states only. No
  parallax gimmicks, no auto-playing carousels.

---

## 4. Phases

### Phase 1 — Foundation & launch-ready core (this delivery)

**Goal:** a complete, deployable marketing site that the client can review and
that the ten local brands can link to immediately.

- Project scaffold: Next.js 16, TypeScript, Tailwind v4, ESLint, Supabase client.
- Design system: tokens, typography, buttons, cards, section primitives,
  header, footer, mobile navigation.
- **Pages**
  - Home (hero, trust bar, services overview, "how we work", locations
    network, testimonials, CTA)
  - Services overview + 6 individual service pages
  - Locations overview + 10 individual location pages (address, phone,
    hours, photo gallery, Google Maps link, link to the local brand site)
  - About
  - Contact / Book a service (lead form)
  - Privacy policy
- Supabase: `locations` and `leads` tables with RLS, server-side form
  handler, validation, anti-spam honeypot.
- SEO: metadata per page, Open Graph images, sitemap, robots, structured data
  (`HVACBusiness` + `LocalBusiness` for each location).
- Responsive, accessible (WCAG AA contrast, keyboard navigation).
- Deliverable: running locally + ready for Vercel deployment.

### Phase 2 — Conversion & local SEO

- Real-time lead notifications (email via Resend, optional SMS) and a simple
  lead inbox in Supabase.
- Online booking calendar (time-slot picker) feeding into `leads`.
- Click-to-call tracking per location (GA4 events + GTM).
- Google Reviews sync: pull live rating/review count for each location on a
  schedule (Places API) so the trust numbers never go stale.
- Location pages expanded with neighbourhood service areas and FAQ blocks.
- Financing / rebates page (Canada Greener Homes, Enbridge HER+ etc. as
  applicable).
- Blog / resources section with 5 seed articles for organic search.

### Phase 3 — Operations & scale

- Lightweight admin dashboard (Supabase Auth) for the client to edit
  services, locations, testimonials and view/export leads.
- Multi-brand theming: the same codebase can serve each local brand's
  micro-site with its own colours and phone number, replacing the ten
  separate sites over time.
- Maintenance-plan sign-up with Stripe.
- Performance budget monitoring, Core Web Vitals tracking, accessibility
  audit.
- Hand-over documentation and training session.

---

## 5. What the client needs to provide

1. ~~Logo files.~~ Received 8 Dec 2026: the "YLL HVAC" mark (blue snowflake,
   red flame, steel and blue swoosh) is rebuilt as SVG in `src/lib/logo-mark.ts`
   and the site accent is now the brand blue. Still to confirm: whether the
   company name in copy should read "YLL HVAC" to match the logo, or stay
   "YLL Heating & Cooling".
2. ~~Head-office phone number and email for the main site.~~ Confirmed:
   437-320-1704 and info@yllheatingandcooling.ca.
3. Any licences / certifications / manufacturer partnerships to display
   (TSSA, HRAI, Carrier, Lennox, etc.).
4. Preferred domain name and DNS access when ready to launch.
5. ~~A Supabase project.~~ Created 17 Dec 2026 (`yll-hvac`, Canada region).

---

## 6. Open questions

- Are the ten local micro-sites to remain live long-term, or to be folded
  into this platform (Phase 3)?
- Service area boundaries: do any locations overlap or share crews?
