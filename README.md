# YLL Heating & Cooling — main company website

Next.js 16 (App Router, TypeScript, Tailwind v4) + Supabase.
See [docs/PROJECT_PLAN.md](docs/PROJECT_PLAN.md) for the phased plan and client brief.

## Run locally

```powershell
npm install
npm run dev
```

Open http://localhost:3000. The site runs fully without Supabase; the booking
form logs leads to the server console until the project is configured.

Production project: Supabase `yll-hvac` (ref `rzflhaajwyavuonfgdye`, region
ca-central-1), created 17 Dec 2026 with the migration in `supabase/migrations`
already applied. Code: https://github.com/gabrieljosesc/yllhvac

## Connect Supabase (Phase 1 lead capture)

1. Create a Supabase project (region `ca-central-1` recommended).
2. Run the files in `supabase/migrations` in order in the SQL editor
   (`0001` creates `locations` and `leads` and seeds the ten locations;
   `0002` creates `subscribers`). Both are applied to the production project.
3. Copy `.env.example` to `.env.local` and fill in the project URL and
   publishable key.

## Structure

| Path | What |
|---|---|
| `src/app` | Routes: home, services, rebates, locations, about, contact, privacy, sitemap, robots |
| `src/components` | `ui` primitives, `site` chrome, `home` sections, `forms` |
| `src/data` | `locations.ts` (generated from the Google profiles), `services.ts`, `rebates.ts` (programs, amounts, `LAST_VERIFIED`), `site.ts` |
| `src/app/actions/leads.ts` | Server action: validates with zod, inserts into Supabase |
| `src/app/actions/newsletter.ts` | Newsletter signup: express consent (CASL) stored with each row in `subscribers` |
| `src/lib/jsonld.tsx` | Schema.org `HVACBusiness` structured data |
| `public/images/locations/<slug>` | 105 job photos from the ten Google Business Profiles |
| `supabase/migrations` | Database schema and seed |

## Content that needs client confirmation

Search the code for `TODO(client)`: production domain, founding year, and the
rebate amounts in `src/data/rebates.ts` (checked against the official pages on
22 Dec 2026; update `LAST_VERIFIED` whenever they are re-checked).
The logo lives in `src/lib/logo-mark.ts` (one source for the header, favicon
and the generated Open Graph image at `src/app/opengraph-image.tsx`).
Main line 437-320-1704 and info@yllheatingandcooling.ca were confirmed by the
client on 8 Dec 2026 and live in `src/data/site.ts`. Phone numbers, addresses, ratings and review counts are a
snapshot of the Google profiles taken 8 Dec 2026.

## Build

```powershell
npm run build
```
