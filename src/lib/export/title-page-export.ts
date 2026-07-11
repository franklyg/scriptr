import type { Project } from "@/types";

export function titlePageCreditLabel(project: Project): string {
  if (project.type === "play") return "by";
  return project.writers.length > 1 ? "written by" : "written by";
}

export function hasTitlePageContent(project: Project): boolean {
  return Boolean(project.title.trim() || project.writers.some((w) => w.trim()));
}

/** Plain-text title page block for exports */
export function titlePageLines(project: Project): string[] {
  const lines: string[] = ["", "", project.title.toUpperCase(), ""];

  if (project.writers.length > 0) {
    lines.push(titlePageCreditLabel(project), "");
    for (const writer of project.writers) {
      lines.push(writer);
    }
  }

  lines.push("");
  return lines;
}

export function titlePageFountain(project: Project): string[] {
  const lines = [`Title: ${project.title}`];
  if (project.writers.length > 0) {
    lines.push(`Author: ${project.writers.join(", ")}`);
  }
  if (project.description) {
    lines.push(`Description: ${project.description}`);
  }
  lines.push("");
  return lines;
}

export function titlePageHtml(project: Project): string {
  const credit = titlePageCreditLabel(project);
  const writersHtml = project.writers
    .map((w) => `<p class="writer-name">${escapeHtml(w)}</p>`)
    .join("\n");

  return `<section class="title-page" id="title-page">
  <div class="title-page-inner">
    <h1 class="script-title">${escapeHtml(project.title.toUpperCase())}</h1>
    ${
      project.writers.length > 0
        ? `<p class="credit-label">${credit}</p>${writersHtml}`
        : ""
    }
  </div>
</section>`;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const TITLE_PAGE_HTML_STYLES = `
  .title-page { min-height: 9in; display: flex; align-items: center; justify-content: center; page-break-after: always; margin-bottom: 2em; }
  .title-page-inner { text-align: center; width: 100%; }
  .script-title { font-family: system-ui, -apple-system, sans-serif; font-size: 22pt; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 2em; }
  .credit-label { font-family: "Courier New", Courier, monospace; font-size: 12pt; text-transform: lowercase; margin-bottom: 1em; color: #444; }
  .writer-name { font-family: "Courier New", Courier, monospace; font-size: 12pt; margin: 0.25em 0; }
`;
