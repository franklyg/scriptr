import type { Chapter, Project, ScriptElement } from "@/types";
import { ELEMENT_LABELS } from "@/types";
import { titlePageLines, titlePageFountain, titlePageHtml, TITLE_PAGE_HTML_STYLES } from "./title-page-export";

export function hasContent(project: Project, chapters: Chapter[]): boolean {
  if (project.title.trim() || project.writers.some((w) => w.trim())) return true;
  return chapters.some((ch) =>
    ch.elements.some((e) => e.content.trim()) || ch.notes.some((n) => n.content.trim())
  );
}

export function chapterHeader(chapter: Chapter, multiChapter: boolean): string[] {
  if (!multiChapter) return [];
  return [`=== ${chapter.title} ===`, ""];
}

export function toPlainText(project: Project, chapters: Chapter[], includeTitlePage = true): string {
  const lines: string[] = [];

  if (includeTitlePage) {
    lines.push(...titlePageLines(project), "---", "");
  }

  const multi = chapters.length > 1;

  for (const chapter of chapters) {
    lines.push(...chapterHeader(chapter, multi));

    for (const el of chapter.elements) {
      if (!el.content.trim()) continue;
      lines.push(...formatTextLine(el));
      lines.push("");
    }

    if (chapter.notes.length > 0) {
      lines.push("--- NOTES ---", "");
      for (const note of chapter.notes) {
        if (note.content.trim()) {
          lines.push(note.content, "");
        }
      }
    }
  }

  return lines.join("\n").trim() + "\n";
}

function formatTextLine(el: ScriptElement): string[] {
  switch (el.type) {
    case "scene-heading":
      return [el.content.toUpperCase()];
    case "action":
      return [el.content];
    case "character":
      return ["                    " + el.content.toUpperCase()];
    case "dialogue":
      return ["          " + el.content];
    case "parenthetical":
      return ["               " + el.content];
    case "transition":
      return [el.content.toUpperCase().padStart(60)];
    default:
      return [el.content];
  }
}

export function toFountain(project: Project, chapters: Chapter[], includeTitlePage = true): string {
  const lines: string[] = includeTitlePage ? [...titlePageFountain(project)] : [];

  const multi = chapters.length > 1;

  for (const chapter of chapters) {
    if (multi) {
      lines.push(`/* ${chapter.title} */`, "");
    }

    for (const el of chapter.elements) {
      if (!el.content.trim()) continue;
      switch (el.type) {
        case "scene-heading":
          lines.push(el.content.toUpperCase(), "");
          break;
        case "action":
          lines.push(el.content, "");
          break;
        case "character":
          lines.push(el.content.toUpperCase());
          break;
        case "dialogue":
          lines.push(el.content, "");
          break;
        case "parenthetical":
          lines.push(el.content);
          break;
        case "transition":
          lines.push(`> ${el.content.toUpperCase()}`, "");
          break;
      }
    }
  }

  return lines.join("\n").trim() + "\n";
}

export function toMarkdown(project: Project, chapters: Chapter[], includeTitlePage = true): string {
  const lines: string[] = [];

  if (includeTitlePage) {
    lines.push(`# ${project.title}`, "");
    if (project.writers.length > 0) {
      lines.push(`*${project.type === "play" ? "By" : "Written by"}*`, "");
      project.writers.forEach((w) => lines.push(`**${w}**`));
      lines.push("");
    }
    lines.push("---", "");
  }

  for (const chapter of chapters) {
    lines.push(`## ${chapter.title}`, "");

    for (const el of chapter.elements) {
      if (!el.content.trim()) continue;
      const label = ELEMENT_LABELS[el.type];
      if (el.type === "scene-heading") {
        lines.push(`### ${el.content.toUpperCase()}`, "");
      } else if (el.type === "character") {
        lines.push(`**${el.content.toUpperCase()}**`);
      } else if (el.type === "dialogue") {
        lines.push(el.content, "");
      } else if (el.type === "parenthetical") {
        lines.push(`*${el.content}*`);
      } else if (el.type === "transition") {
        lines.push(`*${el.content.toUpperCase()}*`, "");
      } else {
        lines.push(`_${label}:_ ${el.content}`, "");
      }
    }

    if (chapter.notes.length > 0) {
      lines.push("### Notes & Ideas", "");
      for (const note of chapter.notes) {
        if (note.content.trim()) {
          lines.push(`- ${note.content.replace(/\n/g, "\n  ")}`, "");
        }
      }
    }
  }

  return lines.join("\n").trim() + "\n";
}

export function toHtml(project: Project, chapters: Chapter[], includeTitlePage = true): string {
  const body: string[] = [];

  if (includeTitlePage) {
    body.push(titlePageHtml(project));
  }

  for (const chapter of chapters) {
    body.push(`<section class="chapter">`);
    body.push(`<h2>${escapeHtml(chapter.title)}</h2>`);

    if (chapter.notes.length > 0) {
      body.push(`<div class="notes">`);
      body.push(`<h3>Notes &amp; Ideas</h3>`);
      for (const note of chapter.notes) {
        if (note.content.trim()) {
          body.push(`<div class="note">${escapeHtml(note.content).replace(/\n/g, "<br>")}</div>`);
        }
      }
      body.push(`</div>`);
    }

    body.push(`<div class="script">`);
    for (const el of chapter.elements) {
      if (!el.content.trim()) continue;
      const cls = el.type;
      const text = escapeHtml(el.content).replace(/\n/g, "<br>");
      body.push(`<p class="${cls}">${text}</p>`);
    }
    body.push(`</div></section>`);
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(project.title)}</title>
  <style>
    body { font-family: "Courier New", Courier, monospace; max-width: 8.5in; margin: 1in auto; line-height: 1.6; color: #111; }
    h1, h2 { font-family: system-ui, -apple-system, sans-serif; }
    h1 { text-align: center; font-size: 18pt; margin-bottom: 0.25em; }
    .meta { text-align: center; color: #555; margin-bottom: 2em; }
    h2 { font-size: 14pt; border-bottom: 1px solid #ccc; padding-bottom: 0.25em; margin-top: 2em; }
    .notes { background: #fffbeb; border: 1px solid #fcd34d; border-radius: 8px; padding: 1em; margin: 1em 0; font-family: system-ui, sans-serif; }
    .notes h3 { font-size: 11pt; color: #b45309; margin: 0 0 0.5em; text-transform: uppercase; letter-spacing: 0.05em; }
    .note { font-size: 10pt; margin-bottom: 0.75em; color: #444; }
    .scene-heading { font-weight: bold; text-transform: uppercase; margin-top: 1.5em; }
    .action { margin: 0.75em 0; }
    .character { text-align: center; text-transform: uppercase; font-weight: bold; margin-top: 1.25em; margin-bottom: 0; max-width: 4in; margin-left: auto; margin-right: auto; }
    .dialogue { max-width: 4in; margin: 0.25em auto 0.75em; padding-left: 1in; padding-right: 1.5in; }
    .parenthetical { max-width: 3in; margin: 0 auto; font-style: italic; text-align: center; }
    .transition { text-align: right; text-transform: uppercase; margin: 1em 0; }
    ${TITLE_PAGE_HTML_STYLES}
  </style>
</head>
<body>
  ${body.join("\n  ")}
</body>
</html>`;
}

export function toRtf(project: Project, chapters: Chapter[], includeTitlePage = true): string {
  const parts: string[] = [
    "{\\rtf1\\ansi\\deff0",
    "{\\fonttbl{\\f0\\fmodern Courier New;}{\\f1\\fswiss Arial;}}",
    "\\f0\\fs24",
  ];

  if (includeTitlePage) {
    parts.push(
      "\\par\\par\\par",
      `\\qc\\f1\\b\\fs36 ${escapeRtf(project.title.toUpperCase())}\\b0\\fs24\\f0\\par\\par\\par`
    );
    if (project.writers.length > 0) {
      parts.push(`\\qc ${project.type === "play" ? "by" : "written by"}\\par\\par`);
      for (const writer of project.writers) {
        parts.push(`\\qc ${escapeRtf(writer)}\\par`);
      }
    }
    parts.push("\\page");
  }

  for (const chapter of chapters) {
    parts.push(`\\b ${escapeRtf(chapter.title)}\\b0\\par\\par`);

    for (const el of chapter.elements) {
      if (!el.content.trim()) continue;
      const text = escapeRtf(el.content);
      switch (el.type) {
        case "scene-heading":
          parts.push(`\\b\\ul ${text.toUpperCase()}\\ul0\\b0\\par\\par`);
          break;
        case "action":
          parts.push(`${text}\\par\\par`);
          break;
        case "character":
          parts.push(`\\qc\\b ${text.toUpperCase()}\\b0\\par`);
          break;
        case "dialogue":
          parts.push(`\\li720 ${text}\\par\\par`);
          break;
        case "parenthetical":
          parts.push(`\\qc\\i ${text}\\i0\\par`);
          break;
        case "transition":
          parts.push(`\\qr\\b ${text.toUpperCase()}\\b0\\par\\par`);
          break;
      }
    }
  }

  parts.push("}");
  return parts.join("\n");
}

export function toJson(project: Project, chapters: Chapter[]): string {
  return JSON.stringify(
    {
      title: project.title,
      type: project.type,
      description: project.description,
      writers: project.writers,
      exportedAt: new Date().toISOString(),
      chapters: chapters.map((ch) => ({
        title: ch.title,
        order: ch.order,
        elements: ch.elements.filter((e) => e.content.trim()),
        notes: ch.notes.filter((n) => n.content.trim()),
      })),
    },
    null,
    2
  );
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeRtf(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/{/g, "\\{")
    .replace(/}/g, "\\}")
    .replace(/\n/g, "\\par ");
}

export function toSpreadsheetRows(
  project: Project,
  chapters: Chapter[],
  includeTitlePage = true
): string[][] {
  const rows: string[][] = [["Chapter", "Line #", "Element Type", "Content"]];

  if (includeTitlePage) {
    rows.push(["Title Page", "—", "Title", project.title]);
    project.writers.forEach((writer, i) => {
      rows.push(["Title Page", "—", `Writer ${i + 1}`, writer]);
    });
  }

  for (const chapter of chapters) {
    let lineNum = 0;
    for (const el of chapter.elements) {
      if (!el.content.trim()) continue;
      lineNum++;
      rows.push([chapter.title, String(lineNum), ELEMENT_LABELS[el.type], el.content]);
    }
  }
  return rows;
}

export function toNotesRows(chapters: Chapter[]): string[][] {
  const rows: string[][] = [["Chapter", "Note", "Last Updated"]];
  for (const chapter of chapters) {
    for (const note of chapter.notes) {
      if (!note.content.trim()) continue;
      rows.push([chapter.title, note.content, note.updatedAt]);
    }
  }
  return rows;
}

export function toCsv(rows: string[][]): string {
  return rows
    .map((row) =>
      row.map((cell) => `"${cell.replace(/"/g, '""').replace(/\n/g, " ")}"`).join(",")
    )
    .join("\n");
}
