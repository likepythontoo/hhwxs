export type ReaderThemeKey = "parchment" | "ink" | "night";

export const readerThemes: Record<ReaderThemeKey, { label: string; page: string; card: string; text: string; muted: string; accent: string }> = {
  parchment: { label: "羊皮纸", page: "#efe4cc", card: "#f8f0dc", text: "#3b2a1a", muted: "#7a6a55", accent: "#8b1e1e" },
  ink: { label: "水墨白", page: "#f2f1ee", card: "#fdfcf9", text: "#222222", muted: "#6b6b6b", accent: "#9b2226" },
  night: { label: "夜阑墨", page: "#16161a", card: "#22222a", text: "#d9d4c7", muted: "#8d8878", accent: "#d4a64a" },
};

export const fontSizes = [14, 15, 17, 19, 21];
