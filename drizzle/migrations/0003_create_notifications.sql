CREATE TABLE public.notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  title text NOT NULL,
  body text,
  link text,
  is_read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX notifications_user_created_idx ON public.notifications (user_id, created_at DESC);
GRANT SELECT, UPDATE, DELETE ON public.notifications TO authenticated;
GRANT ALL ON public.notifications TO service_role;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own notifications" ON public.notifications FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users update own notifications" ON public.notifications FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own notifications" ON public.notifications FOR DELETE TO authenticated USING (auth.uid() = user_id);
REVOKE UPDATE ON public.notifications FROM authenticated;
GRANT UPDATE (is_read) ON public.notifications TO authenticated;

CREATE OR REPLACE FUNCTION public.notify_review_result()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  target uuid;
  label text;
  link text;
  verdict text;
  note text;
BEGIN
  IF NEW.status IS NOT DISTINCT FROM OLD.status OR NEW.status NOT IN ('approved','rejected') THEN
    RETURN NEW;
  END IF;
  verdict := CASE WHEN NEW.status = 'approved' THEN '已通过审核' ELSE '未通过审核' END;
  note := NULL;
  CASE TG_TABLE_NAME
    WHEN 'submissions' THEN target := NEW.author_id; label := '您的投稿《' || NEW.title || '》'; link := '/profile'; note := NEW.reviewer_notes;
    WHEN 'member_claims' THEN target := NEW.user_id; label := '您的校友档案认领'; link := '/members/' || NEW.member_id;
    WHEN 'member_registration_requests' THEN target := NEW.user_id; label := '您的校友登记申请'; link := '/profile'; note := NEW.reviewer_note;
    WHEN 'member_photos' THEN target := NEW.submitted_by; label := '您提交的档案照片'; link := '/members/' || NEW.member_id; note := NEW.reviewer_note;
    WHEN 'member_timeline' THEN target := NEW.submitted_by; label := '您提交的经历「' || NEW.title || '」'; link := '/members/' || NEW.member_id; note := NEW.reviewer_note;
    WHEN 'member_honors' THEN target := NEW.submitted_by; label := '您提交的荣誉「' || NEW.title || '」'; link := '/members/' || NEW.member_id; note := NEW.reviewer_note;
    WHEN 'member_messages' THEN target := NEW.author_id; label := '您的寄语留言'; link := '/members'; note := NEW.reviewer_note;
    WHEN 'alumni_lookups' THEN target := NEW.author_id; label := '您的寻人启事'; link := '/alumni-events'; note := NEW.reviewer_note;
    WHEN 'alumni_gatherings' THEN target := NEW.organizer_id; label := '您发起的聚会「' || NEW.title || '」'; link := '/alumni-events'; note := NEW.reviewer_note;
    ELSE RETURN NEW;
  END CASE;
  IF target IS NULL THEN RETURN NEW; END IF;
  INSERT INTO public.notifications (user_id, title, body, link)
  VALUES (target, label || verdict, CASE WHEN NEW.status = 'rejected' AND note IS NOT NULL AND note <> '' THEN '审核意见：' || note ELSE NULL END, link);
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.notify_review_result() FROM PUBLIC, anon, authenticated;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['submissions','member_claims','member_registration_requests','member_photos','member_timeline','member_honors','member_messages','alumni_lookups','alumni_gatherings'] LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS notify_review_result ON public.%I', t);
    EXECUTE format('CREATE TRIGGER notify_review_result AFTER UPDATE OF status ON public.%I FOR EACH ROW EXECUTE FUNCTION public.notify_review_result()', t);
  END LOOP;
END $$;