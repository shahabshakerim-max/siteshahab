create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
create table if not exists private.public_form_rate_limits (
  scope text not null check (scope in ('support', 'newsletter')),
  identifier_hash text not null check (identifier_hash ~ '^[0-9a-f]{64}$'),
  request_count integer not null check (request_count >= 1),
  window_started_at timestamptz not null,
  updated_at timestamptz not null default now(),
  primary key (scope, identifier_hash)
);
revoke all on private.public_form_rate_limits from public, anon, authenticated, service_role;
create or replace function public.consume_public_form_rate_limit(p_scope text,p_identifier_hash text,p_max_requests integer default 5,p_window_seconds integer default 900)
returns boolean language plpgsql security definer set search_path = '' as $$
declare v_count integer;
begin
 if p_scope not in ('support','newsletter') or p_identifier_hash !~ '^[0-9a-f]{64}$' or p_max_requests < 1 or p_max_requests > 10 or p_window_seconds < 60 or p_window_seconds > 3600 then return false; end if;
 insert into private.public_form_rate_limits(scope,identifier_hash,request_count,window_started_at,updated_at)
 values(p_scope,p_identifier_hash,1,clock_timestamp(),clock_timestamp())
 on conflict(scope,identifier_hash) do update
 set request_count=case when private.public_form_rate_limits.window_started_at <= clock_timestamp()-make_interval(secs=>p_window_seconds) then 1 else private.public_form_rate_limits.request_count+1 end,
 window_started_at=case when private.public_form_rate_limits.window_started_at <= clock_timestamp()-make_interval(secs=>p_window_seconds) then clock_timestamp() else private.public_form_rate_limits.window_started_at end,
 updated_at=clock_timestamp()
 returning request_count into v_count;
 if mod(v_count,100)=0 then delete from private.public_form_rate_limits where updated_at < clock_timestamp()-interval '2 days'; end if;
 return v_count <= p_max_requests;
end; $$;
revoke all on function public.consume_public_form_rate_limit(text,text,integer,integer) from public;
grant execute on function public.consume_public_form_rate_limit(text,text,integer,integer) to anon, authenticated;
