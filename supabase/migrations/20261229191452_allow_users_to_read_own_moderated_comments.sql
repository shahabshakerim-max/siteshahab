-- Allow authenticated users to count and inspect their own moderated submissions.
-- Public visitors continue to see approved comments only.
create policy "Signed-in users can read their own article comments"
on public.article_comments
for select
to authenticated
using (user_id = (select auth.uid()));
