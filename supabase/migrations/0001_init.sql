-- YLL Heating & Cooling — Phase 1 schema
-- Run with: supabase db push   (or paste into the SQL editor)

create extension if not exists "pgcrypto";

-- Locations -------------------------------------------------------------------
create table if not exists public.locations (
  slug          text primary key,
  name          text not null,
  city          text not null,
  region        text not null,
  address       text not null,
  phone         text not null,
  website       text,
  maps_url      text,
  rating        numeric(2,1),
  review_count  integer,
  lat           double precision,
  lng           double precision,
  hero_image    text,
  is_active     boolean not null default true,
  updated_at    timestamptz not null default now()
);

-- Leads -----------------------------------------------------------------------
create type public.lead_urgency as enum ('routine', 'soon', 'emergency');
create type public.lead_status  as enum ('new', 'contacted', 'booked', 'closed', 'spam');

create table if not exists public.leads (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  name          text not null,
  phone         text not null,
  email         text,
  postal_code   text,
  service       text,
  location_slug text references public.locations(slug),
  urgency       public.lead_urgency not null default 'routine',
  message       text,
  source_path   text,
  user_agent    text,
  utm           jsonb,
  status        public.lead_status not null default 'new',
  notes         text
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx     on public.leads (status);

-- Row Level Security ------------------------------------------------------------
alter table public.locations enable row level security;
alter table public.leads     enable row level security;

-- Anyone may read active locations.
create policy "locations are public"
  on public.locations for select
  using (is_active);

-- The website (anon/publishable key) may insert leads but never read them.
create policy "website can submit leads"
  on public.leads for insert
  to anon
  with check (true);

-- Staff (authenticated users) can read and update leads. Phase 3 narrows this by role.
create policy "staff can read leads"
  on public.leads for select
  to authenticated
  using (true);

create policy "staff can update leads"
  on public.leads for update
  to authenticated
  using (true);

-- Seed: the ten locations (snapshot from Google Business Profiles, 8 Dec 2026)
insert into public.locations (slug, name, city, region, address, phone, website, maps_url, rating, review_count, lat, lng, hero_image) values
  ('oshawa',           'Oshawa HVAC',                  'Oshawa',        'Durham Region',       '111 Simcoe St N #173, Oshawa, ON L1G 4S4',        '289-906-2662', 'https://oshawa-hvac.ca/',             'https://maps.app.goo.gl/PQNaPFG9LcYPQetNA', 5.0, 11,  43.9006395, -78.8645051, '/images/locations/oshawa/09.jpg'),
  ('pickering',        'Pickering HVAC',               'Pickering',     'Durham Region',       '939 Dillingham Rd #102b, Pickering, ON L1W 1Z7',  '289-460-4263', 'https://pickeringhvac.ca/',           'https://maps.app.goo.gl/KB9uD55FLNgmsyT56', 4.9, 41,  43.8284911, -79.0684332, '/images/locations/pickering/04.jpg'),
  ('downtown-toronto', 'Downtown Toronto HVAC',        'Toronto',       'Downtown & East End', '276 Carlaw Ave #127a, Toronto, ON M4M 3L1',       '289-724-2513', 'https://downtowntorontohvac.ca/',     'https://maps.app.goo.gl/EinsZD3Fwjfs8KQCA', 4.9, 103, 43.6633066, -79.3412521, '/images/locations/downtown-toronto/04.jpg'),
  ('toronto',          'Toronto Heating & Cooling',    'Toronto',       'Downtown Core',       '128 Simcoe St #607, Toronto, ON M5H 3C6',         '647-371-0340', 'http://heatingandcoolingtoronto.com/','https://maps.app.goo.gl/HDv1XnLMFt62A67a9', 5.0, 21,  43.6490871, -79.3870403, '/images/locations/toronto/05.jpg'),
  ('etobicoke',        'Etobicoke HVAC',               'Etobicoke',     'West Toronto',        '147 Eighth St #103A, Etobicoke, ON M8V 3C9',      '437-494-9312', 'https://etobicokehvac.ca/',           'https://maps.app.goo.gl/dnzVJ4o8mS4Cp3h59', 5.0, 18,  43.6021805, -79.5069046, '/images/locations/etobicoke/01.jpg'),
  ('east-york',        'East York HVAC',               'East York',     'East Toronto',        '35 Thorncliffe Park Dr, East York, ON M4H 1J3',   '647-494-8490', 'https://eastyorkhvac.com/',           'https://maps.app.goo.gl/BjVsiuseiUqohBTM9', 5.0, 60,  43.7019767, -79.3451913, '/images/locations/east-york/01.jpg'),
  ('north-york',       'North York Heating & Cooling', 'North York',    'North Toronto',       '525 Wilson Ave #505, North York, ON M3H 0A7',     '647-951-0827', 'http://northyorkhvac.com/',           'https://maps.app.goo.gl/ZQMZWBrGroM7Ei3e9', 5.0, 11,  43.7338148, -79.446122,  '/images/locations/north-york/01.jpg'),
  ('vaughan',          'Vaughan HVAC',                 'Vaughan',       'York Region',         '8929 Weston Rd #21, Vaughan, ON L4L 0K9',         '647-250-9514', 'http://vaughanheatingcooling.ca/',    'https://maps.app.goo.gl/3UhVUFuFW26ppkW38', 5.0, 53,  43.8185577, -79.5540632, '/images/locations/vaughan/02.jpg'),
  ('richmond-hill',    'Richmond Hill HVAC',           'Richmond Hill', 'York Region',         '10271 Yonge St #136, Richmond Hill, ON L4C 3B7',  '647-788-2487', 'https://hvacrichmondhill.ca/',        'https://maps.app.goo.gl/E67mFTEbexUrgvXDA', 5.0, 26,  43.8778181, -79.4382675, '/images/locations/richmond-hill/01.jpg'),
  ('newmarket',        'HVAC Newmarket',               'Newmarket',     'York Region',         '226 William Roe Blvd, Newmarket, ON L3Y 1B5',     '647-584-3475', 'https://hvacnewmarket.com/',          'https://maps.app.goo.gl/Q1A2ekpqrzoHsUhr8', 4.9, 72,  44.0420239, -79.4665408, '/images/locations/newmarket/05.jpg')
on conflict (slug) do update set
  name = excluded.name, city = excluded.city, region = excluded.region, address = excluded.address,
  phone = excluded.phone, website = excluded.website, maps_url = excluded.maps_url,
  rating = excluded.rating, review_count = excluded.review_count, lat = excluded.lat, lng = excluded.lng,
  hero_image = excluded.hero_image, updated_at = now();
