import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { loadReviewItems, ReviewItem } from "@/lib/alumni/review";
import { toast } from "@/hooks/use-toast";
export default function MyAlumniSubmissions({ userId, version = 0 }: { userId: string; version?: number }) {
 const [items,setItems] = useState<ReviewItem[]>([]);
 const load = () => loadReviewItems(userId).then(setItems).catch(()=>toast({title:"提交记录加载失败",variant:"destructive"}));
 useEffect(()=>{ void load(); },[userId,version]);
 return <section className="space-y-3"><div className="flex items-center justify-between"><h3 className="font-serif text-base font-bold">我的校友内容</h3><Button variant="ghost" size="sm" onClick={load}>刷新</Button></div>
 {!items.length && <p className="text-sm text-muted-foreground">暂无提交记录</p>}
 {items.map(i=><div key={i.id} className="border-b py-3"><div className="flex justify-between gap-3"><p className="break-words text-sm">{i.label} · {i.title}</p><span className="shrink-0 text-xs text-primary">{i.status==="pending"?"待审核":i.status==="approved"?"已通过":"已驳回"}</span></div>{i.reviewer_note && <p className="mt-2 text-xs text-muted-foreground">审核意见：{i.reviewer_note}</p>}</div>)}
 </section>;
}
