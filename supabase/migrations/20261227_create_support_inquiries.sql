create table if not exists public.support_inquiries (
  id uuid primary key default gen_random_uuid(),
  visitor_name text not null check (char_length(visitor_name) between 2 and 120),
  visitor_email text not null check (char_length(visitor_email) <= 254),
  question text not null check (char_length(question) between 5 and 5000),
  answer text,
  status text not null default 'pending' check (status in ('pending','answered','email_failed')),
  admin_notified_at timestamptz,
  answered_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists support_inquiries_status_created_idx on public.support_inquiries(status, created_at desc);
alter table public.support_inquiries enable row level security;
revoke all on table public.support_inquiries from anon, authenticated;
grant insert on table public.support_inquiries to anon;
create policy "Visitors can submit support questions" on public.support_inquiries for insert to anon
with check (
  char_length(visitor_name) between 2 and 120
  and char_length(visitor_email) between 6 and 254
  and char_length(question) between 5 and 5000
  and status = 'pending'
  and answer is null
);
