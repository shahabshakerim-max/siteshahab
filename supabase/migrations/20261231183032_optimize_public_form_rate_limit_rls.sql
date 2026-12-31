drop policy if exists "Rate limit rows are isolated by server hash" on public.public_form_rate_limits;
drop policy if exists "Rate limit insert is isolated by server hash" on public.public_form_rate_limits;
drop policy if exists "Rate limit update is isolated by server hash" on public.public_form_rate_limits;
create policy "Rate limit rows are isolated by server hash" on public.public_form_rate_limits for select to anon
using (scope = ((select coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb) ->> 'x-rate-limit-scope') and identifier_hash = ((select coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb) ->> 'x-rate-limit-hash'));
create policy "Rate limit insert is isolated by server hash" on public.public_form_rate_limits for insert to anon
with check (scope = ((select coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb) ->> 'x-rate-limit-scope') and identifier_hash = ((select coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb) ->> 'x-rate-limit-hash'));
create policy "Rate limit update is isolated by server hash" on public.public_form_rate_limits for update to anon
using (scope = ((select coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb) ->> 'x-rate-limit-scope') and identifier_hash = ((select coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb) ->> 'x-rate-limit-hash'))
with check (scope = ((select coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb) ->> 'x-rate-limit-scope') and identifier_hash = ((select coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb) ->> 'x-rate-limit-hash'));
