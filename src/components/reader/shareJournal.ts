type ShareResult = "shared" | "copied" | "cancelled" | "manual";

// Native sharing can be present but disabled by the browser's permissions.
export async function shareJournal(data: ShareData): Promise<ShareResult> {
  if (navigator.share) {
    try {
      await navigator.share(data);
      return "shared";
    } catch (error) {
      if (error && typeof error === "object" && "name" in error && error.name === "AbortError") return "cancelled";
    }
  }
  try {
    await navigator.clipboard.writeText(`${data.text}：${data.url}`);
    return "copied";
  } catch {
    return "manual";
  }
}