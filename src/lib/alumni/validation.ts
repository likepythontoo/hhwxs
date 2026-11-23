import { z } from "zod";
const optionalText = (max: number) => z.string().trim().max(max);
export const messageSchema = z.string().trim().min(2, "请至少填写2字").max(500, "留言最多500字");
export const lookupSchema = z.object({ target_name: z.string().trim().min(1).max(100), term: optionalText(100), content: z.string().trim().min(5).max(800), contact: optionalText(200) });
export const gatheringSchema = z.object({ title: z.string().trim().min(1).max(150), term: optionalText(100), gather_at: z.string().refine(v => Number.isFinite(Date.parse(v)), "请选择有效时间"), location: optionalText(200), description: optionalText(3000), contact: optionalText(200), max_participants: z.string().refine(v => v === "" || (Number.isInteger(Number(v)) && Number(v) > 0), "人数上限须为正整数") });
export const signupSchema = z.object({ name: z.string().trim().min(1).max(100), term: optionalText(100), contact: optionalText(200), note: optionalText(1000) });
export const timelineSchema = z.object({ year_label: optionalText(100), kind: z.enum(["join", "role", "award", "work", "graduate", "other"]), title: z.string().trim().min(1).max(150), description: optionalText(3000) });
export const honorSchema = z.object({ year: z.string().refine(v => v === "" || /^\d{4}$/.test(v), "年份须为四位数字"), title: z.string().trim().min(1).max(150), issuer: optionalText(200), description: optionalText(3000) });
export const photoSchema = z.object({ image_url: z.string().url().startsWith("https://"), caption: optionalText(300), taken_on: z.string().refine(v => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v)) });
export function signupAvailability(status: string, at: string, count: number, limit: number | null, now = Date.now()) {
  if (status !== "approved") return "活动尚未公开";
  if (Date.parse(at) <= now) return "活动已结束";
  if (limit !== null && count >= limit) return "名额已满";
  return null;
}
