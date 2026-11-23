import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
export default function GatheringPreview() {
 const [items,setItems]=useState<{id:string;title:string;gather_at:string;location:string|null}[]>([]);
 useEffect(()=>{supabase.from("alumni_gatherings").select("id,title,gather_at,location").eq("status","approved").gt("gather_at",new Date().toISOString()).order("gather_at").limit(3).then(({data})=>setItems(data||[]));},[]);
 return <section className="py-12"><div className="container mx-auto max-w-5xl px-4"><div className="mb-6 flex items-center justify-between"><h2 className="font-serif text-2xl font-bold">再聚红湖</h2><Button asChild variant="link"><Link to="/alumni-events">校友互动<ArrowRight/></Link></Button></div>{!items.length?<p className="text-sm text-muted-foreground">暂无即将举行的聚会</p>:<div className="grid gap-4 sm:grid-cols-3">{items.map(g=><Link key={g.id} to="/alumni-events" className="space-y-3 rounded-lg border bg-card p-5"><CalendarDays className="text-primary"/><h3 className="font-serif font-bold">{g.title}</h3><p className="text-xs text-muted-foreground">{new Date(g.gather_at).toLocaleDateString("zh-CN")} · {g.location||"地点待定"}</p></Link>)}</div>}</div></section>;
}
