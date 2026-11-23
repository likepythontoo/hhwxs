import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArchiveMember, compareTerms, completeness, provinceFor } from "@/lib/alumni/statistics";
import { toast } from "@/hooks/use-toast";
export default function ArchiveInsights({members,workCounts,province,onProvinceChange}: {members:ArchiveMember[];workCounts:Record<string,number>;province:string|null;onProvinceChange:(v:string|null)=>void}) {
 const [scores,setScores]=useState<Record<string,{messages:number;attendance:number}>>({});
 useEffect(()=>{supabase.rpc("alumni_activity_scores").then(({data,error})=>{if(error)return toast({title:"活跃度统计加载失败",variant:"destructive"});const s:typeof scores={};data?.forEach(r=>{s[r.member_id]={messages:Number(r.message_count),attendance:Number(r.attendance_count)};});setScores(s);});},[]);
 const terms=useMemo(()=>compareTerms(members,workCounts),[members,workCounts]);
 const regions=useMemo(()=>{const counts:Record<string,number>={};members.forEach(m=>{const p=provinceFor(m.city);counts[p]=(counts[p]||0)+1;});return Object.entries(counts).sort((a,b)=>b[1]-a[1]);},[members]);
 const ranking=useMemo(()=>members.map(m=>({...m,works:workCounts[m.id]||0,...(scores[m.id]||{messages:0,attendance:0}),score:(workCounts[m.id]||0)+(scores[m.id]?.messages||0)+(scores[m.id]?.attendance||0)})).filter(m=>m.score>0).sort((a,b)=>b.score-a.score).slice(0,10),[members,workCounts,scores]);
 const complete=members.filter(m=>completeness(m)===100).length;
 const average=members.length?Math.round(members.reduce((n,m)=>n+completeness(m),0)/members.length):0;
 return <section className="border-y bg-secondary/30 py-12"><div className="container mx-auto max-w-5xl space-y-10 px-4">
 <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs text-primary">红湖 · 校友数据</p><h2 className="mt-2 font-serif text-2xl font-bold">每一份档案，都是一段传承</h2></div><div className="w-full max-w-xs"><p className="mb-2 flex justify-between text-sm"><span>档案平均完整度</span><strong className="text-primary">{average}%</strong></p><Progress value={average}/><p className="mt-2 text-xs text-muted-foreground">已完整 {complete} 人 · 待补全 {members.length-complete} 人</p></div></div>
 <div className="grid gap-10 lg:grid-cols-2"><div><h3 className="mb-4 font-serif text-lg font-bold">届别对比</h3><div className="max-h-80 overflow-auto"><table className="w-full text-left text-sm"><thead className="text-muted-foreground"><tr className="border-b"><th className="py-2">届别</th><th>人数</th><th>作品</th><th>认领率</th></tr></thead><tbody>{terms.map(t=><tr key={t.term} className="border-b"><td className="py-3">{t.term}</td><td>{t.members}</td><td>{t.works}</td><td className="text-primary">{Math.round(t.claimed/t.members*100)}%</td></tr>)}</tbody></table></div></div>
 <div><h3 className="mb-4 font-serif text-lg font-bold">校友地域</h3><div className="flex flex-wrap gap-2"><Button size="sm" variant={province===null?"default":"outline"} onClick={()=>onProvinceChange(null)}>全部</Button>{regions.map(([p,n])=><Button key={p} size="sm" variant={province===p?"default":"outline"} onClick={()=>onProvinceChange(p)}>{p} <span className="opacity-60">{n}</span></Button>)}</div></div></div>
 <div><h3 className="mb-4 font-serif text-lg font-bold">校友活跃榜</h3>{!ranking.length?<p className="text-sm text-muted-foreground">暂无活跃记录</p>:<div className="grid gap-x-8 sm:grid-cols-2">{ranking.map((m,i)=><Link to={`/members/${m.id}`} key={m.id} className="flex items-center gap-3 border-b py-3"><span className="w-5 text-sm text-primary">{i+1}</span><div className="min-w-0 flex-1"><p className="font-serif font-bold">{m.name} <span className="text-xs font-normal text-muted-foreground">{m.term}</span></p><p className="mt-1 text-xs text-muted-foreground">作品 {m.works} · 留言 {m.messages} · 活动 {m.attendance}</p></div><strong className="text-primary">{m.score}</strong></Link>)}</div>}</div>
 </div></section>;
}
