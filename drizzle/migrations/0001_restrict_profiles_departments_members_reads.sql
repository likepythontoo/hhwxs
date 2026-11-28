DROP POLICY "Authenticated can view profiles" ON public.profiles;
CREATE POLICY "Users and managers view profiles" ON public.profiles FOR SELECT TO authenticated
USING (auth.uid() = user_id OR public.has_management_access(auth.uid()));

DROP POLICY "Dept members viewable by authenticated" ON public.department_members;
CREATE POLICY "Own, head or managers view dept members" ON public.department_members FOR SELECT TO authenticated
USING (auth.uid() = user_id OR public.is_department_head(auth.uid(), department_id) OR public.has_management_access(auth.uid()));

DROP POLICY "Members viewable by everyone" ON public.members;
CREATE POLICY "Owners and managers view full member records" ON public.members FOR SELECT TO authenticated
USING (auth.uid() = user_id OR public.has_management_access(auth.uid()));

CREATE VIEW public.members_public WITH (security_barrier = true) AS
SELECT id, name, term, role_title, bio, avatar_url, created_at, major, introduction, literary_tags, memoir, city,
       coalesce(is_claimed, false) AS is_claimed,
       to_char(birthday, 'MM-DD') AS birthday_md,
       joined_date, featured_quote
FROM public.members;
GRANT SELECT ON public.members_public TO anon, authenticated, service_role;