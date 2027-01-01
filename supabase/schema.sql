-- Fardachi: Supabase schema
create extension if not exists pgcrypto;
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text not null default '',
  level text not null default 'مبتدی',
  published boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  body text not null default '',
  position integer not null default 0,
  published boolean not null default false,
  unique(course_id,position)
);
create table if not exists public.enrollments (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  enrolled_at timestamptz not null default now(),
  primary key(user_id,course_id)
);
create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed_at timestamptz not null default now(),
  primary key(user_id,lesson_id)
);
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_progress enable row level security;
create policy "Profiles are visible to their owner" on public.profiles for select using(auth.uid()=id);
create policy "Users can update their profile" on public.profiles for update using(auth.uid()=id) with check(auth.uid()=id);
create policy "Published courses are public" on public.courses for select using(published=true);
create policy "Published lessons are public" on public.lessons for select using(published=true and exists(select 1 from public.courses c where c.id=course_id and c.published=true));
create policy "Users can view own enrollments" on public.enrollments for select using(auth.uid()=user_id);
create policy "Users can enroll themselves" on public.enrollments for insert with check(auth.uid()=user_id);
create policy "Users can view own progress" on public.lesson_progress for select using(auth.uid()=user_id);
drop policy if exists "Users can add own progress" on public.lesson_progress;
drop policy if exists "Users can update own progress" on public.lesson_progress;
drop policy if exists "Users can mark enrolled lessons complete" on public.lesson_progress;
create policy "Users can mark enrolled lessons complete"
on public.lesson_progress for insert
with check (
  (select auth.uid()) = user_id
  and exists (
    select 1
    from public.lessons l
    join public.enrollments e on e.course_id = l.course_id
    where l.id = lesson_id
      and l.published = true
      and e.user_id = (select auth.uid())
  )
);
create policy "Users can remove own progress" on public.lesson_progress for delete using(auth.uid()=user_id);
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path=public as $$
begin
  insert into public.profiles(id,display_name) values(new.id,coalesce(new.raw_user_meta_data->>'display_name',''));
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

-- ثبت درخواست‌های پشتیبانی و خبرنامه؛ دسترسی عمومی فقط برای ثبت اطلاعات است.
create table if not exists public.support_inquiries (
  id uuid primary key default gen_random_uuid(),
  visitor_name text not null,
  visitor_email text not null,
  question text not null,
  status text not null default 'pending' check (status in ('pending','email_failed','answered')),
  answer text,
  created_at timestamptz not null default now(),
  answered_at timestamptz,
  admin_notified_at timestamptz
);
create index if not exists support_inquiries_status_created_idx
  on public.support_inquiries(status, created_at desc);
alter table public.support_inquiries enable row level security;
drop policy if exists "Visitors can submit support inquiries" on public.support_inquiries;
create policy "Visitors can submit support inquiries"
  on public.support_inquiries for insert
  with check (
    char_length(visitor_name) between 2 and 120
    and visitor_email like '%@%.%'
    and char_length(question) between 5 and 5000
    and status = 'pending'
  );

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  name text,
  consent_at timestamptz not null,
  status text not null default 'pending' check (status in ('pending','active','unsubscribed')),
  created_at timestamptz not null default now()
);
alter table public.newsletter_subscribers enable row level security;
-- Server-only tokens for double opt-in and unsubscribe.
create table if not exists public.newsletter_tokens (
  id uuid primary key default gen_random_uuid(),
  subscriber_id uuid not null references public.newsletter_subscribers(id) on delete cascade,
  purpose text not null check (purpose in ('confirm', 'unsubscribe')),
  token_hash text not null unique check (token_hash ~ '^[a-f0-9]{64}
drop policy if exists "Visitors can subscribe to newsletter" on public.newsletter_subscribers;
create policy "Visitors can subscribe to newsletter"
  on public.newsletter_subscribers for insert
  with check (
    email like '%@%.%'
    and consent_at is not null
    and status = 'pending'
    and (name is null or char_length(name) <= 80)
  );
),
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
drop policy if exists "Visitors can subscribe to newsletter" on public.newsletter_subscribers;
drop policy if exists "public can request newsletter subscription" on public.newsletter_subscribers;
create policy "public can request newsletter subscription"
  on public.newsletter_subscribers for insert to anon, authenticated
  with check (
    email like '%@%.%'
    and email = lower(btrim(email))
    and char_length(email) between 6 and 254
    and consent_at <= now()
    and consent_at > now() - interval '1 hour'
    and status = 'pending'
    and (name is null or char_length(name) <= 80)
  );
drop policy if exists "Visitors can subscribe to newsletter" on public.newsletter_subscribers;
create policy "Visitors can subscribe to newsletter"
  on public.newsletter_subscribers for insert
  with check (
    email like '%@%.%'
    and consent_at is not null
    and status = 'pending'
    and (name is null or char_length(name) <= 80)
  );


-- Atomic, server-only token consumption for confirmation and unsubscribe.
create or replace function public.confirm_newsletter_token(p_token_hash text)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_token_id uuid;
  v_subscriber_id uuid;
begin
  if p_token_hash is null or p_token_hash !~ '^[a-f0-9]{64}$' then return false; end if;
  select t.id, t.subscriber_id into v_token_id, v_subscriber_id
  from public.newsletter_tokens t
  join public.newsletter_subscribers s on s.id = t.subscriber_id
  where t.token_hash = p_token_hash and t.purpose = 'confirm'
    and t.consumed_at is null and t.expires_at > now() and s.status = 'pending'
  for update of t, s;
  if not found then return false; end if;
  update public.newsletter_tokens set consumed_at = now()
    where id = v_token_id and consumed_at is null;
  update public.newsletter_subscribers
    set status = 'active', unsubscribed_at = null
    where id = v_subscriber_id and status = 'pending';
  if not found then return false; end if;
  update public.newsletter_tokens set consumed_at = now()
    where subscriber_id = v_subscriber_id and purpose = 'confirm' and consumed_at is null;
  return true;
end;
$$;

create or replace function public.unsubscribe_newsletter_token(p_token_hash text)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_token_id uuid;
  v_subscriber_id uuid;
begin
  if p_token_hash is null or p_token_hash !~ '^[a-f0-9]{64}$' then return false; end if;
  select t.id, t.subscriber_id into v_token_id, v_subscriber_id
  from public.newsletter_tokens t
  where t.token_hash = p_token_hash and t.purpose = 'unsubscribe'
    and t.consumed_at is null and t.expires_at > now()
  for update of t;
  if not found then return false; end if;
  update public.newsletter_tokens set consumed_at = now()
    where id = v_token_id and consumed_at is null;
  update public.newsletter_subscribers
    set status = 'unsubscribed', unsubscribed_at = now()
    where id = v_subscriber_id and status in ('active', 'pending');
  update public.newsletter_tokens set consumed_at = now()
    where subscriber_id = v_subscriber_id and purpose = 'confirm' and consumed_at is null;
  return true;
end;
$$;

revoke all on function public.confirm_newsletter_token(text) from public, anon, authenticated;
revoke all on function public.unsubscribe_newsletter_token(text) from public, anon, authenticated;
grant execute on function public.confirm_newsletter_token(text) to service_role;
grant execute on function public.unsubscribe_newsletter_token(text) to service_role;
