import { useQuery } from "@tanstack/react-query";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Count = { key: string; label: string; tab: string; count: number };

const head = { count: "exact" as const, head: true };

const PendingTasks = ({ onNavigate, allowedTabs }: { onNavigate: (tab: string) => void; allowedTabs: string[] }) => {
  const { data, isLoading } = useQuery({
    queryKey: ["admin-pending-tasks"],
    queryFn: async (): Promise<Count[]> => {
      const alumniTables = ["member_photos", "member_timeline", "member_honors", "member_messages", "alumni_lookups", "alumni_gatherings"] as const;
      const [subs, msgs, claims, regs, recruit, ...alumni] = await Promise.all([
        supabase.from("submissions").select("id", head).eq("status", "pending"),
        supabase.from("messages").select("id", head).eq("is_read", false),
        supabase.from("member_claims").select("id", head).eq("status", "pending"),
        supabase.from("member_registration_requests").select("id", head).eq("status", "pending"),
        supabase.from("recruitment_applications").select("id", head).eq("status", "pending"),
        ...alumniTables.map((t) => supabase.from(t).select("id", head).eq("status", "pending")),
      ]);
      return [
        { key: "subs", label: "待审稿件", tab: "submissions", count: subs.count || 0 },
        { key: "alumni", label: "待审校友内容", tab: "alumni_review", count: alumni.reduce((s, r) => s + (r.count || 0), 0) },
        { key: "regs", label: "校友登记申请", tab: "registration_requests", count: regs.count || 0 },
        { key: "claims", label: "档案认领申请", tab: "claims", count: claims.count || 0 },
        { key: "recruit", label: "待审招新", tab: "recruitment", count: recruit.count || 0 },
        { key: "msgs", label: "未读留言", tab: "messages", count: msgs.count || 0 },
      ];
    },
  });

  const items = (data || []).filter((i) => allowedTabs.includes(i.tab));
  const total = items.reduce((s, i) => s + i.count, 0);

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-serif text-base font-bold">待办一览</h3>
        <span className="text-xs text-muted-foreground">{isLoading ? "统计中…" : total ? `共 ${total} 项待处理` : "全部处理完毕"}</span>
      </div>
      {!isLoading && total === 0 ? (
        <div className="flex items-center gap-2 py-4 text-sm text-muted-foreground"><CheckCircle2 className="h-4 w-4 text-primary" /> 暂时没有需要处理的事项</div>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {items.map((i) => (
            <button key={i.key} onClick={() => onNavigate(i.tab)}
              className={`group rounded-lg border p-3 text-left transition hover:shadow-md ${i.count ? "border-primary/40 bg-primary/5" : "border-border"}`}>
              <p className={`text-2xl font-bold ${i.count ? "text-primary" : "text-muted-foreground"}`}>{i.count}</p>
              <p className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                {i.label}<ArrowRight className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default PendingTasks;
