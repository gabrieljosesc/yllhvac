-- Newsletter subscribers (Phase 2 start). Collected on the website with express
-- consent (CASL). No emails are sent from the site itself; the list is exported
-- to, or synced with, a sending tool that provides the unsubscribe mechanism.

create type public.subscriber_status as enum ('subscribed', 'unsubscribed');

create table if not exists public.subscribers (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),
  email           text not null,
  consent_text    text not null,           -- exact wording the person agreed to
  consent_at      timestamptz not null default now(),
  source_path     text,
  user_agent      text,
  status          public.subscriber_status not null default 'subscribed',
  unsubscribed_at timestamptz
);

-- One row per address, case-insensitive.
create unique index if not exists subscribers_email_key on public.subscribers (lower(email));
create index if not exists subscribers_created_at_idx on public.subscribers (created_at desc);

alter table public.subscribers enable row level security;

-- The website may add subscribers but never read the list.
create policy "website can subscribe"
  on public.subscribers for insert
  to anon
  with check (true);

create policy "staff can read subscribers"
  on public.subscribers for select
  to authenticated
  using (true);

create policy "staff can update subscribers"
  on public.subscribers for update
  to authenticated
  using (true);
