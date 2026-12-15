import { afterEach, describe, expect, it, vi } from "vitest";
import { shareJournal } from "./shareJournal";

const data = { title: "墨香阁", text: "邀你品读", url: "https://hhwxs.lovable.app/moxiang/test" };
afterEach(() => vi.restoreAllMocks());

describe("journal sharing", () => {
  const setup = (share: unknown, writeText = vi.fn().mockResolvedValue(undefined)) => {
    vi.spyOn(navigator as { readonly share?: unknown }, "share", "get").mockReturnValue(share);
    vi.spyOn(navigator, "clipboard", "get").mockReturnValue({ writeText } as unknown as Clipboard);
    return writeText;
  };

  // jsdom does not provide these browser APIs.
  Object.defineProperty(navigator, "share", { configurable: true, get: () => undefined });
  Object.defineProperty(navigator, "clipboard", { configurable: true, get: () => undefined });

  it("uses native sharing when available", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    const copy = setup(share);
    expect(await shareJournal(data)).toBe("shared");
    expect(share).toHaveBeenCalledWith(data);
    expect(copy).not.toHaveBeenCalled();
  });
  it("copies a single link without native sharing", async () => {
    const copy = setup(undefined);
    expect(await shareJournal(data)).toBe("copied");
    expect(copy).toHaveBeenCalledWith(`${data.text}：${data.url}`);
  });
  it("falls back to copying if native sharing is denied", async () => {
    const copy = setup(vi.fn().mockRejectedValue(new DOMException("Denied", "NotAllowedError")));
    expect(await shareJournal(data)).toBe("copied");
    expect(copy).toHaveBeenCalledOnce();
  });
  it("does not copy after a user cancels", async () => {
    const copy = setup(vi.fn().mockRejectedValue(new DOMException("Cancelled", "AbortError")));
    expect(await shareJournal(data)).toBe("cancelled");
    expect(copy).not.toHaveBeenCalled();
  });
  it("offers manual copy when clipboard permissions are denied", async () => {
    setup(undefined, vi.fn().mockRejectedValue(new Error("Denied")));
    expect(await shareJournal(data)).toBe("manual");
  });
});