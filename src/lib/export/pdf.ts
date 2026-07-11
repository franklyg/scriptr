import { jsPDF } from "jspdf";
import type { Chapter, Project, ScriptElement } from "@/types";
import { titlePageCreditLabel } from "./title-page-export";

const PAGE_WIDTH = 8.5;
const PAGE_HEIGHT = 11;
const MARGIN_LEFT = 1.5;
const MARGIN_RIGHT = 1.0;
const MARGIN_TOP = 1.0;
const MARGIN_BOTTOM = 1.0;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT;
const FONT_SIZE = 12;
const LINE_HEIGHT = 0.2;

function renderTitlePage(doc: jsPDF, project: Project): void {
  const centerX = PAGE_WIDTH / 2;
  let y = PAGE_HEIGHT * 0.35;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  const titleLines = doc.splitTextToSize(project.title.toUpperCase(), CONTENT_WIDTH);
  doc.text(titleLines, centerX, y, { align: "center" });
  y += titleLines.length * 0.35 + 0.6;

  if (project.writers.length > 0) {
    doc.setFont("courier", "normal");
    doc.setFontSize(FONT_SIZE);
    doc.text(titlePageCreditLabel(project), centerX, y, { align: "center" });
    y += 0.5;

    for (const writer of project.writers) {
      doc.text(writer, centerX, y, { align: "center" });
      y += LINE_HEIGHT * 1.2;
    }
  }

  doc.addPage();
}

export function toPdf(
  project: Project,
  chapters: Chapter[],
  includeTitlePage = true
): Blob {
  const doc = new jsPDF({ unit: "in", format: "letter" });
  doc.setFont("courier", "normal");
  doc.setFontSize(FONT_SIZE);

  if (includeTitlePage) {
    renderTitlePage(doc, project);
  }

  let y = MARGIN_TOP;

  const newPageIfNeeded = (needed = LINE_HEIGHT) => {
    if (y + needed > PAGE_HEIGHT - MARGIN_BOTTOM) {
      doc.addPage();
      y = MARGIN_TOP;
    }
  };

  const multi = chapters.length > 1;

  for (const chapter of chapters) {
    if (multi) {
      newPageIfNeeded(0.6);
      y += 0.3;
      doc.setFont("courier", "bold");
      doc.text(chapter.title, MARGIN_LEFT, y);
      doc.setFont("courier", "normal");
      y += LINE_HEIGHT * 1.5;
    }

    if (chapter.notes.length > 0) {
      newPageIfNeeded(0.5);
      doc.setFont("courier", "bold");
      doc.setFontSize(10);
      doc.text("NOTES & IDEAS", MARGIN_LEFT, y);
      y += LINE_HEIGHT;
      doc.setFont("courier", "normal");
      for (const note of chapter.notes) {
        if (!note.content.trim()) continue;
        const lines = doc.splitTextToSize(note.content, CONTENT_WIDTH - 0.2);
        for (const line of lines) {
          newPageIfNeeded();
          doc.text(line, MARGIN_LEFT + 0.1, y);
          y += LINE_HEIGHT;
        }
        y += LINE_HEIGHT * 0.5;
      }
      doc.setFontSize(FONT_SIZE);
      y += LINE_HEIGHT;
    }

    for (const el of chapter.elements) {
      if (!el.content.trim()) continue;
      y = renderElement(doc, el, y, newPageIfNeeded);
    }
  }

  return doc.output("blob");
}

function renderElement(
  doc: jsPDF,
  el: ScriptElement,
  y: number,
  newPageIfNeeded: (needed?: number) => void
): number {
  const dialogueLeft = MARGIN_LEFT + 1.0;
  const dialogueWidth = CONTENT_WIDTH - 1.5;
  const charCenter = PAGE_WIDTH / 2;

  switch (el.type) {
    case "scene-heading": {
      newPageIfNeeded(LINE_HEIGHT * 2);
      y += LINE_HEIGHT;
      doc.setFont("courier", "bold");
      const lines = doc.splitTextToSize(el.content.toUpperCase(), CONTENT_WIDTH);
      for (const line of lines) {
        newPageIfNeeded();
        doc.text(line, MARGIN_LEFT, y);
        y += LINE_HEIGHT;
      }
      doc.setFont("courier", "normal");
      y += LINE_HEIGHT * 0.5;
      break;
    }
    case "action": {
      const lines = doc.splitTextToSize(el.content, CONTENT_WIDTH);
      for (const line of lines) {
        newPageIfNeeded();
        doc.text(line, MARGIN_LEFT, y);
        y += LINE_HEIGHT;
      }
      y += LINE_HEIGHT * 0.5;
      break;
    }
    case "character": {
      newPageIfNeeded(LINE_HEIGHT * 2);
      y += LINE_HEIGHT;
      doc.setFont("courier", "bold");
      doc.text(el.content.toUpperCase(), charCenter, y, { align: "center" });
      doc.setFont("courier", "normal");
      y += LINE_HEIGHT;
      break;
    }
    case "dialogue": {
      const lines = doc.splitTextToSize(el.content, dialogueWidth);
      for (const line of lines) {
        newPageIfNeeded();
        doc.text(line, dialogueLeft, y);
        y += LINE_HEIGHT;
      }
      y += LINE_HEIGHT * 0.5;
      break;
    }
    case "parenthetical": {
      const lines = doc.splitTextToSize(el.content, dialogueWidth - 0.5);
      for (const line of lines) {
        newPageIfNeeded();
        doc.text(line, charCenter, y, { align: "center" });
        y += LINE_HEIGHT;
      }
      break;
    }
    case "transition": {
      newPageIfNeeded(LINE_HEIGHT * 2);
      y += LINE_HEIGHT;
      doc.text(el.content.toUpperCase(), PAGE_WIDTH - MARGIN_RIGHT, y, {
        align: "right",
      });
      y += LINE_HEIGHT * 1.5;
      break;
    }
  }

  return y;
}
