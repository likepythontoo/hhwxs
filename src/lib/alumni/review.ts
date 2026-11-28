import { supabase } from "@/integrations/supabase/client";
export const contentTypes = [
 { table: "member_photos", label: "照片" }, { table: "member_timeline", label: "经历" },
 { table: "member_honors", label: "荣誉" }, { table: "member_messages", label: "留言" },
 { table: "alumni_lookups", label: "寻人" }, { table: "alumni_gatherings", label: "聚会" },
] as const;
export type ContentTable = typeof contentTypes[number]["table"];
export interface ReviewItem { id: string; table: ContentTable; label: string; title: string; body: string; image_url?: string; status: string; reviewer_note: string | null; created_at: string; }
export async function loadReviewItems(userId?: string) {
 const batches = await Promise.all(contentTypes.map(async type => {
   let query = supabase.from(type.table).select("*").order("created_at", { ascending: false });
   if (userId) query = (query as any).eq(type.table === "alumni_gatherings" ? "organizer_id" : ["member_messages", "alumni_lookups"].includes(type.table) ? "author_id" : "submitted_by", userId);
   const { data, error } = await query;
   if (error) throw error;
   return (data || []).map(row => {
     const r = row as unknown as Record<string, unknown>;
     return { id: String(r.id), table: type.table, label: type.label, title: String(r.title || r.target_name || r.caption || r.author_name || "校友照片"), body: String(r.content || r.description || r.caption || ""), image_url: typeof r.image_url === "string" ? r.image_url : undefined, status: String(r.status), reviewer_note: r.reviewer_note as string | null, created_at: String(r.created_at) };
   });
 }));
 return batches.flat().sort((a,b) => b.created_at.localeCompare(a.created_at));
}
