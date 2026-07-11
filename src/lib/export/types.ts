import type { Chapter, Project } from "@/types";

export type ExportFormat =
  | "docx"
  | "pdf"
  | "xlsx"
  | "csv"
  | "txt"
  | "fountain"
  | "html"
  | "rtf"
  | "md"
  | "json";

export type ExportScope = "full" | "chapter";

export interface ExportOption {
  id: ExportFormat;
  label: string;
  extension: string;
  mimeType: string;
  description: string;
  category: "document" | "spreadsheet" | "screenplay" | "other";
  /** Opens in Google Docs when uploaded */
  googleDocs?: boolean;
  /** Opens in Google Sheets when uploaded */
  googleSheets?: boolean;
}

export const EXPORT_OPTIONS: ExportOption[] = [
  {
    id: "docx",
    label: "Word Document",
    extension: "docx",
    mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    description: "Microsoft Word & Google Docs",
    category: "document",
    googleDocs: true,
  },
  {
    id: "pdf",
    label: "PDF",
    extension: "pdf",
    mimeType: "application/pdf",
    description: "Industry-standard printable format",
    category: "document",
  },
  {
    id: "rtf",
    label: "Rich Text (RTF)",
    extension: "rtf",
    mimeType: "application/rtf",
    description: "Opens in Word, Pages & Google Docs",
    category: "document",
    googleDocs: true,
  },
  {
    id: "xlsx",
    label: "Excel Spreadsheet",
    extension: "xlsx",
    mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    description: "Structured script + notes (Google Sheets)",
    category: "spreadsheet",
    googleSheets: true,
  },
  {
    id: "csv",
    label: "CSV Spreadsheet",
    extension: "csv",
    mimeType: "text/csv",
    description: "Import into Google Sheets or Excel",
    category: "spreadsheet",
    googleSheets: true,
  },
  {
    id: "fountain",
    label: "Fountain",
    extension: "fountain",
    mimeType: "text/plain",
    description: "Industry screenplay markup format",
    category: "screenplay",
  },
  {
    id: "txt",
    label: "Plain Text",
    extension: "txt",
    mimeType: "text/plain",
    description: "Simple readable text file",
    category: "screenplay",
  },
  {
    id: "html",
    label: "HTML Document",
    extension: "html",
    mimeType: "text/html",
    description: "Web page — import to Google Docs",
    category: "other",
    googleDocs: true,
  },
  {
    id: "md",
    label: "Markdown",
    extension: "md",
    mimeType: "text/markdown",
    description: "For GitHub, Notion & dev tools",
    category: "other",
  },
  {
    id: "json",
    label: "JSON Backup",
    extension: "json",
    mimeType: "application/json",
    description: "Full structured project backup",
    category: "other",
  },
];

export function sanitizeFilename(name: string): string {
  return name.replace(/[^\w\s-]/g, "").replace(/\s+/g, "_").slice(0, 80) || "script";
}

export function getExportChapters(
  project: Project,
  scope: ExportScope,
  chapterId?: string | null
): Chapter[] {
  if (scope === "chapter" && chapterId) {
    const ch = project.chapters.find((c) => c.id === chapterId);
    return ch ? [ch] : [...project.chapters].sort((a, b) => a.order - b.order);
  }
  return [...project.chapters].sort((a, b) => a.order - b.order);
}

export function buildFilename(
  project: Project,
  format: ExportFormat,
  scope: ExportScope,
  chapterTitle?: string
): string {
  const ext = EXPORT_OPTIONS.find((o) => o.id === format)?.extension ?? format;
  const base = sanitizeFilename(project.title);
  if (scope === "chapter" && chapterTitle) {
    return `${base}_${sanitizeFilename(chapterTitle)}.${ext}`;
  }
  return `${base}.${ext}`;
}
