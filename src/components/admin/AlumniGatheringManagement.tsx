import { useEffect, useState } from "react";
import { Download, Pencil, RefreshCw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { gatheringSchema } from "@/lib/alumni/validation";
import { toast } from "@/hooks/use-toast";
import * as XLSX from "xlsx";
type Gathering = Database["public"]["Tables"]["alumni_gatherings"]["Row"];
type Signup = Database["public"]["Tables"]["alumni_gathering_signups"]["Row"];
export default function AlumniGatheringManagement() {
 const [items,setItems]=useState<Gathering[]>([]);
 const [selected,setSelected]=useState<Gathering|null>(null);
 const [signups,setSignups]=useState<Signup[]>([]);
 const [editing,setEditing]=useState<Gathering|null>(null);
 const [busy,setBusy]=useState(false);
 const load=async()=>{ const {data,error}=await supabase.from("alumni_gatherings").select("*").order("gather_at",{ascending:false}); if(error) toast({title:"活动加载失败",variant:"destructive"}); else setItems(data||[]); };
 useEffect(()=>{void load();},[]);
 const showSignups=async(g:Gathering)=>{setSignups([]);setSelected(g); const {data,error}=await supabase.from("alumni_gathering_signups").select("*").eq("gathering_id",g.id).order("created_at"); if(error) toast({title:"报名名单加载失败",variant:"destructive"});else setSignups(data||[]);};
 const save=async()=>{if(!editing)return;
 const parsed=gatheringSchema.safeParse({...editing,term:editing.term||"",location:editing.location||"",description:editing.description||"",contact:editing.contact||"",max_participants:editing.max_participants?.toString()||""});
 if(!parsed.success)return toast({title:"请检查活动信息",description:parsed.error.issues[0]?.message,variant:"destructive"});
 setBusy(true);const {data,error}=await supabase.from("alumni_gatherings").update({title:parsed.data.title,term:parsed.data.term||null,gather_at:new Date(parsed.data.gather_at).toISOString(),location:parsed.data.location||null,description:parsed.data.description||null,contact:parsed.data.contact||null,max_participants:parsed.data.max_participants?Number(parsed.data.max_participants):null}).eq("id",editing.id).select("id");setBusy(false);
 if(error||!data?.length)return toast({title:"保存失败",description:error?.message,variant:"destructive"});setEditing(null);toast({title:"活动已更新"});void load();};
 const exportList=()=>{const ws=XLSX.utils.json_to_sheet(signups.map(s=>({姓名:s.name,届别:s.term||"",联系方式:s.contact||"",备注:s.note||"",报名时间:new Date(s.created_at).toLocaleString("zh-CN")})));const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,"报名名单");XLSX.writeFile(wb,"校友聚会报名名单.xlsx");};
 return <div className="space-y-5"><div className="flex justify-between"><h2 className="font-serif text-xl font-bold">校友活动管理</h2><Button variant="outline" size="icon" title="刷新" onClick={load}><RefreshCw/></Button></div>
 {!items.length&&<p className="py-12 text-center text-muted-foreground">暂无校友活动</p>}
 {items.map(g=><article key={g.id} className="flex flex-wrap items-center justify-between gap-4 border-b py-5"><div className="min-w-0"><h3 className="break-words font-serif font-bold">{g.title}</h3><p className="mt-1 text-xs text-muted-foreground">{new Date(g.gather_at).toLocaleString("zh-CN")} · {g.location||"地点待定"} · {g.status==="approved"?"已公开":g.status==="pending"?"待审核":"已驳回"}</p></div><div className="flex gap-2"><Button variant="outline" size="sm" onClick={()=>setEditing(g)}><Pencil/>编辑</Button><Button size="sm" onClick={()=>showSignups(g)}>报名名单</Button></div></article>)}
 <Dialog open={!!selected} onOpenChange={v=>{if(!v)setSelected(null);}}><DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto"><DialogHeader><DialogTitle>{selected?.title} · 报名名单</DialogTitle><DialogDescription>共 {signups.length} 人</DialogDescription></DialogHeader><Button variant="outline" size="sm" disabled={!signups.length} onClick={exportList}><Download/>导出 Excel</Button><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="p-2">姓名</th><th>届别</th><th>联系方式</th><th>备注</th></tr></thead><tbody>{signups.map(s=><tr key={s.id} className="border-b"><td className="p-2">{s.name}</td><td>{s.term}</td><td>{s.contact}</td><td>{s.note}</td></tr>)}</tbody></table></div></DialogContent></Dialog>
 <Dialog open={!!editing} onOpenChange={v=>{if(!v)setEditing(null);}}><DialogContent className="max-h-[85vh] overflow-y-auto"><DialogHeader><DialogTitle>编辑校友活动</DialogTitle><DialogDescription>保存后更新活动信息。</DialogDescription></DialogHeader>{editing&&<div className="space-y-3">
 <Label>聚会主题<Input value={editing.title} maxLength={150} onChange={e=>setEditing({...editing,title:e.target.value})}/></Label>
 <Label>时间<Input type="datetime-local" value={new Date(new Date(editing.gather_at).getTime()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16)} onChange={e=>{if(e.target.value)setEditing({...editing,gather_at:new Date(e.target.value).toISOString()});}}/></Label>
 <Label>地点<Input value={editing.location||""} maxLength={200} onChange={e=>setEditing({...editing,location:e.target.value})}/></Label>
 <Label>面向届别<Input value={editing.term||""} maxLength={100} onChange={e=>setEditing({...editing,term:e.target.value})}/></Label>
 <Label>人数上限<Input type="number" min={1} value={editing.max_participants??""} onChange={e=>setEditing({...editing,max_participants:e.target.value?Number(e.target.value):null})}/></Label>
 <Label>联系方式<Input value={editing.contact||""} maxLength={200} onChange={e=>setEditing({...editing,contact:e.target.value})}/></Label>
 <Label>活动说明<Textarea value={editing.description||""} maxLength={3000} onChange={e=>setEditing({...editing,description:e.target.value})}/></Label>
 <Button disabled={busy} onClick={save}>保存</Button></div>}</DialogContent></Dialog></div>;
}
