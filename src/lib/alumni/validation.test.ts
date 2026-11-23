import { describe, it, expect } from "vitest";
import { signupAvailability, messageSchema, gatheringSchema } from "./validation";
describe("校友活动与内容规则", () => {
  it("待审核活动不能报名", () => expect(signupAvailability("pending", "2030-01-01", 0, null, 0)).toBe("活动尚未公开"));
  it("人数达到上限不能报名", () => expect(signupAvailability("approved", "2030-01-01", 3, 3, 0)).toBe("名额已满"));
  it("结束活动不能报名", () => expect(signupAvailability("approved", "2020-01-01", 0, null, Date.parse("2026-09-17"))).toBe("活动已结束"));
  it("未设上限仍可报名", () => expect(signupAvailability("approved", "2030-01-01", 200, null, 0)).toBeNull());
  it("留言限制为500字", () => { expect(messageSchema.safeParse("字".repeat(500)).success).toBe(true); expect(messageSchema.safeParse("字".repeat(501)).success).toBe(false); });
  it("人数上限必须为正整数", () => { const v = { title: "聚会", term: "", gather_at: "2030-01-01", location: "", description: "", contact: "", max_participants: "-1" }; expect(gatheringSchema.safeParse(v).success).toBe(false); expect(gatheringSchema.safeParse({ ...v, max_participants: "3" }).success).toBe(true); });
});
