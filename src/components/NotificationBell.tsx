import { Bell, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface Notice {
  id: string;
  title: string;
  body: string | null;
  link: string | null;
  is_read: boolean;
  created_at: string;
}

const NotificationBell = ({ userId }: { userId: string }) => {
  const qc = useQueryClient();
  const key = ["notifications", userId];
  const { data: items = [] } = useQuery({
    queryKey: key,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("notifications")
        .select("id,title,body,link,is_read,created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(30);
      if (error) throw error;
      return (data || []) as Notice[];
    },
    refetchInterval: 60_000,
  });
  const unread = items.filter((n) => !n.is_read).length;

  const markRead = useMutation({
    mutationFn: async (ids: string[]) => {
      if (!ids.length) return;
      const { error } = await supabase.from("notifications").update({ is_read: true }).in("id", ids);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: key }),
  });

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="relative flex items-center opacity-80 transition-opacity hover:opacity-100" aria-label="消息通知" title="消息通知">
          <Bell className="h-4 w-4" />
          {unread > 0 && (
            <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-primary">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(22rem,calc(100vw-1.5rem))] p-0">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <span className="font-serif text-sm font-bold">消息通知</span>
          {unread > 0 && (
            <button
              onClick={() => markRead.mutate(items.filter((n) => !n.is_read).map((n) => n.id))}
              className="flex items-center gap-1 text-xs text-primary hover:underline"
            >
              <Check className="h-3 w-3" /> 全部已读
            </button>
          )}
        </div>
        <div className="max-h-[60vh] overflow-y-auto">
          {items.length === 0 && <p className="py-10 text-center text-sm text-muted-foreground">暂无通知</p>}
          {items.map((n) => {
            const inner = (
              <div className={`border-b border-border/60 px-4 py-3 text-left transition hover:bg-secondary ${n.is_read ? "opacity-60" : ""}`}>
                <div className="flex items-start gap-2">
                  {!n.is_read && <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />}
                  <div className="min-w-0">
                    <p className="text-sm font-medium leading-snug">{n.title}</p>
                    {n.body && <p className="mt-1 text-xs text-muted-foreground">{n.body}</p>}
                    <p className="mt-1 text-[10px] text-muted-foreground/70">{new Date(n.created_at).toLocaleString("zh-CN")}</p>
                  </div>
                </div>
              </div>
            );
            const onClick = () => !n.is_read && markRead.mutate([n.id]);
            return n.link ? (
              <Link key={n.id} to={n.link} onClick={onClick} className="block">{inner}</Link>
            ) : (
              <button key={n.id} onClick={onClick} className="block w-full">{inner}</button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default NotificationBell;
