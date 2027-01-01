-- Consolidate public-approved and owner-only reads into one SELECT policy.
-- This avoids duplicate permissive policies for authenticated users.
drop policy if exists "Signed-in users can read their own article comments"
on public.article_comments;

drop policy if exists "Anyone can read approved article comments"
on public.article_comments;

create policy "Readers can read approved or own article comments"
on public.article_comments
for select
to anon, authenticated
using (
  status = 'approved'
  or (
    auth.uid() is not null
    and user_id = (select auth.uid())
  )
);
