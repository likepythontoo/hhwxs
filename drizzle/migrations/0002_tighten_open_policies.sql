DROP POLICY IF EXISTS "Authenticated can view posts" ON public.forum_posts;
CREATE POLICY "Authenticated can view posts" ON public.forum_posts FOR SELECT TO authenticated USING (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "Authenticated can view comments" ON public.forum_comments;
CREATE POLICY "Authenticated can view comments" ON public.forum_comments FOR SELECT TO authenticated USING (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "Anyone can submit" ON public.submissions;
CREATE POLICY "Anyone can submit" ON public.submissions FOR INSERT WITH CHECK (
  (author_id IS NULL OR author_id = auth.uid())
  AND coalesce(status,'pending') = 'pending'
  AND coalesce(is_featured,false) = false
  AND coalesce(recommend_count,0) = 0
  AND reviewer_notes IS NULL
  AND length(title) BETWEEN 1 AND 200
  AND length(author_name) BETWEEN 1 AND 100
);

DROP POLICY IF EXISTS "Member works viewable by everyone" ON public.member_works;
CREATE POLICY "Member works viewable by everyone" ON public.member_works FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.submissions s WHERE s.id = submission_id AND s.status = 'approved')
);

DROP POLICY IF EXISTS "Anyone can read visits" ON public.site_visits;
CREATE POLICY "Admins can read visits" ON public.site_visits FOR SELECT USING (public.has_admin_access(auth.uid()));
DROP POLICY IF EXISTS "Anyone can record visit" ON public.site_visits;
CREATE POLICY "Anyone can record visit" ON public.site_visits FOR INSERT WITH CHECK (page IS NULL OR length(page) <= 200);
CREATE OR REPLACE FUNCTION public.site_visit_count() RETURNS bigint LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$ SELECT count(*) FROM public.site_visits $$;
GRANT EXECUTE ON FUNCTION public.site_visit_count() TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit application" ON public.recruitment_applications;
CREATE POLICY "Anyone can submit application" ON public.recruitment_applications FOR INSERT WITH CHECK (
  coalesce(status,'pending') = 'pending' AND reviewer_id IS NULL AND reviewer_notes IS NULL
  AND length(name) BETWEEN 1 AND 100 AND length(phone) BETWEEN 1 AND 30
);

DROP POLICY IF EXISTS "Anyone can submit messages" ON public.messages;
CREATE POLICY "Anyone can submit messages" ON public.messages FOR INSERT WITH CHECK (
  coalesce(is_read,false) = false AND length(name) BETWEEN 1 AND 100 AND length(content) BETWEEN 1 AND 2000
);

DROP POLICY IF EXISTS "Authenticated can upload submission files" ON storage.objects;
CREATE POLICY "Authenticated can upload submission files" ON storage.objects FOR INSERT TO authenticated WITH CHECK (
  bucket_id = 'submissions' AND (storage.foldername(name))[1] = (select auth.uid()::text)
);