import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  HeadingLevel,
  BorderStyle,
  PageBreak,
} from "docx";
import type { Chapter, Project, ScriptElement } from "@/types";
import { titlePageCreditLabel } from "./title-page-export";

function titlePageParagraphs(project: Project): Paragraph[] {
  const paras: Paragraph[] = [
    new Paragraph({ spacing: { before: 3000 } }),
    new Paragraph({
      children: [
        new TextRun({
          text: project.title.toUpperCase(),
          bold: true,
          font: "Arial",
          size: 36,
        }),
      ],
      alignment: AlignmentType.CENTER,
      spacing: { after: 600 },
    }),
  ];

  if (project.writers.length > 0) {
    paras.push(
      new Paragraph({
        children: [
          new TextRun({
            text: titlePageCreditLabel(project),
            font: "Courier New",
            size: 24,
          }),
        ],
        alignment: AlignmentType.CENTER,
        spacing: { after: 240 },
      })
    );
    for (const writer of project.writers) {
      paras.push(
        new Paragraph({
          children: [
            new TextRun({ text: writer, font: "Courier New", size: 24 }),
          ],
          alignment: AlignmentType.CENTER,
          spacing: { after: 120 },
        })
      );
    }
  }

  paras.push(
    new Paragraph({ children: [new PageBreak()] })
  );

  return paras;
}

function elementToParagraphs(el: ScriptElement): Paragraph[] {
  if (!el.content.trim()) return [];

  const courier = "Courier New";
  const size = 24; // 12pt in half-points

  switch (el.type) {
    case "scene-heading":
      return [
        new Paragraph({
          children: [
            new TextRun({
              text: el.content.toUpperCase(),
              bold: true,
              font: courier,
              size,
            }),
          ],
          spacing: { before: 240, after: 120 },
        }),
      ];
    case "action":
      return [
        new Paragraph({
          children: [new TextRun({ text: el.content, font: courier, size })],
          spacing: { after: 120 },
        }),
      ];
    case "character":
      return [
        new Paragraph({
          children: [
            new TextRun({
              text: el.content.toUpperCase(),
              bold: true,
              font: courier,
              size,
            }),
          ],
          alignment: AlignmentType.CENTER,
          spacing: { before: 240 },
        }),
      ];
    case "dialogue":
      return [
        new Paragraph({
          children: [new TextRun({ text: el.content, font: courier, size })],
          indent: { left: 720, right: 720 },
          spacing: { after: 120 },
        }),
      ];
    case "parenthetical":
      return [
        new Paragraph({
          children: [
            new TextRun({ text: el.content, font: courier, size, italics: true }),
          ],
          alignment: AlignmentType.CENTER,
          spacing: { after: 60 },
        }),
      ];
    case "transition":
      return [
        new Paragraph({
          children: [
            new TextRun({
              text: el.content.toUpperCase(),
              font: courier,
              size,
            }),
          ],
          alignment: AlignmentType.RIGHT,
          spacing: { before: 240, after: 120 },
        }),
      ];
    default:
      return [
        new Paragraph({
          children: [new TextRun({ text: el.content, font: courier, size })],
        }),
      ];
  }
}

export async function toDocx(
  project: Project,
  chapters: Chapter[],
  includeTitlePage = true
): Promise<Blob> {
  const children: Paragraph[] = includeTitlePage ? titlePageParagraphs(project) : [];

  const multi = chapters.length > 1;

  for (const chapter of chapters) {
    if (multi) {
      children.push(
        new Paragraph({
          text: chapter.title,
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 480, after: 240 },
          border: {
            bottom: { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" },
          },
        })
      );
    }

    if (chapter.notes.length > 0) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: "NOTES & IDEAS",
              bold: true,
              font: "Arial",
              size: 20,
              color: "B45309",
            }),
          ],
          spacing: { before: 240, after: 120 },
        })
      );
      for (const note of chapter.notes) {
        if (!note.content.trim()) continue;
        children.push(
          new Paragraph({
            children: [
              new TextRun({ text: note.content, font: "Arial", size: 20 }),
            ],
            spacing: { after: 120 },
            shading: { fill: "FFF7ED" },
          })
        );
      }
    }

    for (const el of chapter.elements) {
      children.push(...elementToParagraphs(el));
    }
  }

  const doc = new Document({
    sections: [{ children }],
  });

  return Packer.toBlob(doc);
}
