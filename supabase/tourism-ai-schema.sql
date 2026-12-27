-- Newsletter subscriber table. Applied to Supabase project fardachi.
create table if not exists public.newsletter_subscribers (
 id uuid primary key default gen_random_uuid(),
 email text not null unique check (length(email) <= 254),
 name text check (name is null or length(name) <= 80),
 status text not null default 'pending' check (status in ('pending','active','unsubscribed')),
 consent_at timestamptz not null,
 created_at timestamptz not null default now(),
 unsubscribed_at timestamptz
);
alter table public.newsletter_subscribers enable row level security;
grant insert on public.newsletter_subscribers to anon;
create policy "public can request newsletter subscription"
 on public.newsletter_subscribers for insert to anon
 with check (status = 'pending' and consent_at <= now() and consent_at > now() - interval '1 hour');
create index if not exists newsletter_subscribers_status_idx on public.newsletter_subscribers(status);

-- Auth profile fields live in auth.users user_metadata:
-- first_name, last_name, interests. These are profile fields only, never authorization claims.
-- Google OAuth requires Google client ID/secret configured in Supabase Auth Providers.
-- Phone OTP requires an SMS provider configured in Supabase Auth; provider charges may apply.
-- Redirect URL: https://siteshahab.vercel.app/auth/callback
-- Email newsletters require verified sending domain and double opt-in before status='active'.
