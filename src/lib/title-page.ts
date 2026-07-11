export const TITLE_PAGE_ID = "title-page";

export function parseWritersInput(text: string): string[] {
  return text
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function writersToText(writers: string[]): string {
  return writers.join("\n");
}

/** Format writer credits for display (e.g. "Alice and Bob") */
export function formatWritersCredit(writers: string[]): string {
  if (writers.length === 0) return "";
  if (writers.length === 1) return writers[0];
  if (writers.length === 2) return `${writers[0]} and ${writers[1]}`;
  return `${writers.slice(0, -1).join(", ")}, and ${writers[writers.length - 1]}`;
}

export function isTitlePageActive(activeChapterId: string | null): boolean {
  return activeChapterId === TITLE_PAGE_ID;
}
