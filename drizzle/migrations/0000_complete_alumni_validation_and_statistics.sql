CREATE OR REPLACE FUNCTION public.validate_alumni_signup() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE g public.alumni_gatherings; n bigint;
BEGIN
 IF TG_OP = 'UPDATE' AND (NEW.gathering_id <> OLD.gathering_id OR NEW.user_id <> OLD.user_id) THEN RAISE EXCEPTION '不能更换报名所属活动或用户'; END IF;
 SELECT * INTO g FROM public.alumni_gatherings WHERE id = NEW.gathering_id FOR UPDATE;
 IF g.id IS NULL OR g.status <> 'approved' THEN RAISE EXCEPTION '活动尚未公开'; END IF;
 IF g.gather_at <= now() THEN RAISE EXCEPTION '活动已结束，不能报名'; END IF;
 IF TG_OP = 'INSERT' AND g.max_participants IS NOT NULL THEN
  SELECT count(*) INTO n FROM public.alumni_gathering_signups WHERE gathering_id = g.id;
  IF n >= g.max_participants THEN RAISE EXCEPTION '名额已满'; END IF;
 END IF;
 IF length(trim(NEW.name)) NOT BETWEEN 1 AND 100 OR length(coalesce(NEW.contact,'')) > 200 OR length(coalesce(NEW.note,'')) > 1000 THEN RAISE EXCEPTION '报名信息不符合要求'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER validate_alumni_signup BEFORE INSERT OR UPDATE ON public.alumni_gathering_signups FOR EACH ROW EXECUTE FUNCTION public.validate_alumni_signup();
CREATE OR REPLACE FUNCTION public.validate_alumni_content() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
 IF TG_TABLE_NAME IN ('member_photos','member_timeline','member_honors') THEN
  IF NOT public.has_management_access(auth.uid()) AND NOT EXISTS (SELECT 1 FROM public.members WHERE id=NEW.member_id AND user_id=auth.uid()) THEN RAISE EXCEPTION '只能补充本人已认领的档案'; END IF;
 END IF;
 IF TG_TABLE_NAME = 'member_messages' THEN
  IF length(trim(NEW.content)) NOT BETWEEN 2 AND 500 THEN RAISE EXCEPTION '留言须为2至500字'; END IF;
 ELSIF TG_TABLE_NAME = 'alumni_lookups' THEN
  IF length(trim(NEW.target_name)) NOT BETWEEN 1 AND 100 OR length(trim(NEW.content)) NOT BETWEEN 5 AND 800 OR length(coalesce(NEW.contact,'')) > 200 THEN RAISE EXCEPTION '寻人信息不符合要求'; END IF;
 ELSIF TG_TABLE_NAME = 'alumni_gatherings' THEN
  IF length(trim(NEW.title)) NOT BETWEEN 1 AND 150 OR length(coalesce(NEW.description,'')) > 3000 OR length(coalesce(NEW.contact,'')) > 200 OR (NEW.max_participants IS NOT NULL AND NEW.max_participants < 1) THEN RAISE EXCEPTION '聚会信息不符合要求'; END IF;
  IF TG_OP='INSERT' AND NEW.gather_at <= now() THEN RAISE EXCEPTION '聚会时间须在未来'; END IF;
 ELSIF TG_TABLE_NAME = 'member_photos' THEN
  IF NEW.image_url NOT LIKE 'https://%' OR length(coalesce(NEW.caption,'')) > 300 THEN RAISE EXCEPTION '照片信息不符合要求'; END IF;
 ELSE
  IF length(trim(NEW.title)) NOT BETWEEN 1 AND 150 OR length(coalesce(NEW.description,'')) > 3000 THEN RAISE EXCEPTION '档案信息不符合要求'; END IF;
 END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER validate_member_photos BEFORE INSERT OR UPDATE ON public.member_photos FOR EACH ROW EXECUTE FUNCTION public.validate_alumni_content();
CREATE TRIGGER validate_member_timeline BEFORE INSERT OR UPDATE ON public.member_timeline FOR EACH ROW EXECUTE FUNCTION public.validate_alumni_content();
CREATE TRIGGER validate_member_honors BEFORE INSERT OR UPDATE ON public.member_honors FOR EACH ROW EXECUTE FUNCTION public.validate_alumni_content();
CREATE TRIGGER validate_member_messages BEFORE INSERT OR UPDATE ON public.member_messages FOR EACH ROW EXECUTE FUNCTION public.validate_alumni_content();
CREATE TRIGGER validate_alumni_lookups BEFORE INSERT OR UPDATE ON public.alumni_lookups FOR EACH ROW EXECUTE FUNCTION public.validate_alumni_content();
CREATE TRIGGER validate_alumni_gatherings BEFORE INSERT OR UPDATE ON public.alumni_gatherings FOR EACH ROW EXECUTE FUNCTION public.validate_alumni_content();
CREATE OR REPLACE FUNCTION public.alumni_activity_scores() RETURNS TABLE(member_id uuid, message_count bigint, attendance_count bigint) LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
 SELECT m.id,
 (SELECT count(*) FROM public.member_messages mm WHERE mm.author_id=m.user_id AND mm.status='approved'),
 (SELECT count(*) FROM public.alumni_gathering_signups s JOIN public.alumni_gatherings g ON g.id=s.gathering_id WHERE s.user_id=m.user_id AND g.status='approved')
 FROM public.members m WHERE m.user_id IS NOT NULL;
$$;
REVOKE ALL ON FUNCTION public.alumni_activity_scores() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.alumni_activity_scores() TO anon, authenticated, service_role;