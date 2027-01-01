drop policy if exists "Signed-in visitors can submit support questions" on public.support_inquiries;
drop policy if exists "Visitors can submit support questions" on public.support_inquiries;
drop policy if exists "Visitors and members can submit support questions" on public.support_inquiries;
grant insert on table public.support_inquiries to anon, authenticated;
create policy "Visitors and members can submit support questions"
on public.support_inquiries
for insert
to anon, authenticated
with check (
  char_length(visitor_name) between 2 and 120
  and char_length(visitor_email) between 6 and 254
  and char_length(question) between 5 and 5000
  and status = 'pending'
  and answer is null
  and admin_notified_at is null
  and answered_at is null
);