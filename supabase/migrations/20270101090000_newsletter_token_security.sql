-- Secure server-only token storage for newsletter double opt-in and unsubscribe.
-- Public visitors may submit pending subscriptions, but cannot read or mutate subscriber records.
create table if not exists public.newsletter_tokens (
  id uuid primary key default gen_random_uuid(),
  subscriber_id uuid not null references public.newsletter_subscribers(id) on delete cascade,
  purpose text not null check (purpose in ('confirm', 'unsubscribe')),
  token_hash text not null unique check (token_hash ~ '^[a-f0-9]{64}$'),
  expires_at timestamptz not null,
  consumed_at timestamptz,
  created_at timestamptz not null default now(),
  check (expires_at > created_at)
);

create index if not exists newsletter_tokens_subscriber_purpose_idx
  on public.newsletter_tokens (subscriber_id, purpose, created_at desc);
create index if not exists newsletter_tokens_live_lookup_idx
  on public.newsletter_tokens (token_hash, purpose, expires_at)
  where consumed_at is null;

alter table public.newsletter_tokens enable row level security;
revoke all on table public.newsletter_tokens from public, anon, authenticated;
revoke all on table public.newsletter_subscribers from public, anon, authenticated;
grant insert on table public.newsletter_subscribers to anon, authenticated;

drop policy if exists "public can request newsletter subscription" on public.newsletter_subscribers;
create policy "public can request newsletter subscription"
  on public.newsletter_subscribers
  for insert
  to anon, authenticated
  with check (
    status = 'pending'
    and consent_at <= now()
    and consent_at > now() - interval '1 hour'
    and char_length(email) between 6 and 254
    and email = lower(btrim(email))
    and (name is null or char_length(name) <= 80)
  );
