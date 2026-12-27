-- Run only after a Supabase project has been explicitly provisioned and configured.
create table if not exists public.newsletter_subscribers (
 id uuid primary key default gen_random_uuid(),
 email text not null unique,
 name text,
 status text not null default 'pending' check (status in ('pending','active','unsubscribed')),
 consent_at timestamptz not null,
 created_at timestamptz not null default now(),
 unsubscribed_at timestamptz
);
alter table public.newsletter_subscribers enable row level security;
-- No public SELECT/UPDATE policies: subscriptions are written by a server-side trusted role only.
create index if not exists newsletter_subscribers_status_idx on public.newsletter_subscribers(status);
-- Profile fields are stored in Supabase Auth user_metadata: first_name, last_name, phone, interests.
-- Enable Google OAuth and phone OTP in Supabase Auth dashboard, configure redirect URL:
-- https://siteshahab.vercel.app/auth/callback
-- For production newsletter delivery, configure double opt-in and a transactional email provider.
