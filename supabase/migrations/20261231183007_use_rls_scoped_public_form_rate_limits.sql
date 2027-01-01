create table if not exists public.public_form_rate_limits (
  scope text not null check (scope in ('support','newsletter')),
  identifier_hash text not null check (identifier_hash ~ '^[0-9a-f]{64}$'),
  request_count integer not null check (request_count >= 1),
  window_started_at timestamptz not null,
  updated_at timestamptz not null default now(),
  primary key (scope, identifier_hash)
);
alter table public.public_form_rate_limits enable row level security;
revoke all on public.public_form_rate_limits from public, authenticated, service_role;
grant select, insert, update on public.public_form_rate_limits to anon;
create policy "Rate limit rows are isolated by server hash" on public.public_form_rate_limits for select to anon
using (scope = (coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb ->> 'x-rate-limit-scope') and identifier_hash = (coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb ->> 'x-rate-limit-hash'));
create policy "Rate limit insert is isolated by server hash" on public.public_form_rate_limits for insert to anon
with check (scope = (coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb ->> 'x-rate-limit-scope') and identifier_hash = (coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb ->> 'x-rate-limit-hash'));
create policy "Rate limit update is isolated by server hash" on public.public_form_rate_limits for update to anon
using (scope = (coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb ->> 'x-rate-limit-scope') and identifier_hash = (coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb ->> 'x-rate-limit-hash'))
with check (scope = (coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb ->> 'x-rate-limit-scope') and identifier_hash = (coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb ->> 'x-rate-limit-hash'));
create or replace function public.consume_public_form_rate_limit(p_scope text, p_identifier_hash text)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_count integer;
  v_headers jsonb := coalesce(nullif(pg_catalog.current_setting('request.headers', true), ''), '{}')::jsonb;
begin
  if p_scope not in ('support','newsletter')
     or p_identifier_hash !~ '^[0-9a-f]{64}$'
     or v_headers ->> 'x-rate-limit-scope' is distinct from p_scope
     or v_headers ->> 'x-rate-limit-hash' is distinct from p_identifier_hash then
    return false;
  end if;
  insert into public.public_form_rate_limits(scope,identifier_hash,request_count,window_started_at,updated_at)
  values(p_scope,p_identifier_hash,1,pg_catalog.clock_timestamp(),pg_catalog.clock_timestamp())
  on conflict(scope,identifier_hash) do update
  set request_count=case when public.public_form_rate_limits.window_started_at <= pg_catalog.clock_timestamp()-pg_catalog.make_interval(secs=>900) then 1 else public.public_form_rate_limits.request_count+1 end,
      window_started_at=case when public.public_form_rate_limits.window_started_at <= pg_catalog.clock_timestamp()-pg_catalog.make_interval(secs=>900) then pg_catalog.clock_timestamp() else public.public_form_rate_limits.window_started_at end,
      updated_at=pg_catalog.clock_timestamp()
  returning request_count into v_count;
  if pg_catalog.mod(v_count,100)=0 then
    delete from public.public_form_rate_limits where updated_at < pg_catalog.clock_timestamp()-interval '2 days';
  end if;
  return v_count <= 5;
end;
$$;
revoke all on function public.consume_public_form_rate_limit(text,text) from public, authenticated;
grant execute on function public.consume_public_form_rate_limit(text,text) to anon;
drop function if exists public.consume_public_form_rate_limit(text,text,integer,integer);
drop table if exists private.public_form_rate_limits;
drop schema if exists private;
