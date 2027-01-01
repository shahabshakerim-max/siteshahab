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
