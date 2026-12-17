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
2. Run `supabase/migrations/0001_init.sql` in the SQL editor (creates
   `locations` and `leads`, RLS policies, and seeds the ten locations).
3. Copy `.env.example` to `.env.local` and fill in the project URL and
   publishable key.

## Structure

| Path | What |
|---|---|
| `src/app` | Routes: home, services, locations, about, contact, privacy, sitemap, robots |
| `src/components` | `ui` primitives, `site` chrome, `home` sections, `forms` |
| `src/data` | `locations.ts` (generated from the Google profiles), `services.ts`, `site.ts` |
| `src/app/actions/leads.ts` | Server action: validates with zod, inserts into Supabase |
| `src/lib/jsonld.tsx` | Schema.org `HVACBusiness` structured data |
| `public/images/locations/<slug>` | 105 job photos from the ten Google Business Profiles |
| `supabase/migrations` | Database schema and seed |

## Content that needs client confirmation

Search the code for `TODO(client)`: production domain and founding year.
The logo lives in `src/lib/logo-mark.ts` (one source for the header, favicon
and the generated Open Graph image at `src/app/opengraph-image.tsx`).
Main line 437-320-1704 and info@yllheatingandcooling.ca were confirmed by the
client on 8 Dec 2026 and live in `src/data/site.ts`. Phone numbers, addresses, ratings and review counts are a
snapshot of the Google profiles taken 8 Dec 2026.

## Build

```powershell
npm run build
```
