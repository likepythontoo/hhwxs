import { useEffect, useState } from "react";
import { Check, X, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { loadReviewItems, ReviewItem } from "@/lib/alumni/review";
import { toast } from "@/hooks/use-toast";
const AlumniContentReview = () => {
 const [items, setItems] = useState<ReviewItem[]>([]);
 const [status, setStatus] = useState("pending");
 const [notes, setNotes] = useState<Record<string,string>>({});
 const [busy, setBusy] = useState(false);
 const load = async () => { setBusy(true); try { setItems(await loadReviewItems()); } catch { toast({ title: "审核内容加载失败", variant: "destructive" }); } finally { setBusy(false); } };
 useEffect(() => { void load(); }, []);
 const review = async (item: ReviewItem, next: string) => {
   const note = (notes[item.id] || "").trim();
   if (next === "rejected" && !note) return toast({ title: "请填写驳回理由", variant: "destructive" });
   setBusy(true);
   const { data: { user } } = await supabase.auth.getUser();
   if (!user) { setBusy(false); return; }
   const { data, error } = await supabase.from(item.table).update({ status: next, reviewer_id: user.id, reviewer_note: note || null, reviewed_at: new Date().toISOString() }).eq("id", item.id).eq("status", item.status).select("id");
   setBusy(false);
   if (error || !data?.length) return toast({ title: "审核未保存", description: error?.message || "内容已由其他人处理，请刷新", variant: "destructive" });
   toast({ title: next === "approved" ? "已通过，内容已公开" : "已驳回" }); void load();
 };
 return <div className="space-y-5">
   <div className="flex items-center justify-between"><h2 className="font-serif text-xl font-bold">校友内容审核</h2><Button variant="outline" size="icon" title="刷新" onClick={load} disabled={busy}><RefreshCw /></Button></div>
   <Tabs value={status} onValueChange={setStatus}><TabsList><TabsTrigger value="pending">待审核</TabsTrigger><TabsTrigger value="approved">已通过</TabsTrigger><TabsTrigger value="rejected">已驳回</TabsTrigger></TabsList></Tabs>
   {busy && <p className="text-sm text-muted-foreground">正在处理…</p>}
   {!busy && !items.some(i=>i.status===status) && <p className="py-12 text-center text-muted-foreground">暂无此类内容</p>}
   <div className="grid gap-4 lg:grid-cols-2">{items.filter(i=>i.status===status).map(item => <article key={item.id} className="min-w-0 space-y-3 rounded-lg border bg-card p-5">
     <p className="text-xs text-primary">{item.label} · {new Date(item.created_at).toLocaleDateString("zh-CN")}</p><h3 className="break-words font-serif font-bold">{item.title}</h3>
     {item.image_url && <img src={item.image_url} alt={item.title} className="max-h-60 w-full rounded-md object-contain" />}
     <p className="whitespace-pre-line break-words text-sm text-muted-foreground">{item.body}</p>
     {item.reviewer_note && <p className="text-sm text-muted-foreground">审核反馈：{item.reviewer_note}</p>}
     <Textarea aria-label={`审核理由-${item.id}`} placeholder="审核意见 / 驳回理由" maxLength={1000} value={notes[item.id] || ""} onChange={e=>setNotes(n=>({...n,[item.id]:e.target.value}))}/>
     <div className="flex gap-2"><Button size="sm" disabled={busy || status==="approved"} onClick={()=>review(item,"approved")}><Check />通过</Button><Button size="sm" variant="destructive" disabled={busy || status==="rejected"} onClick={()=>review(item,"rejected")}><X />驳回</Button></div>
   </article>)}</div>
 </div>;
};
export default AlumniContentReview;
