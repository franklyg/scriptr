import type { Project } from "@/types";
import type { ExportFormat, ExportScope } from "./types";
import {
  buildFilename,
  getExportChapters,
  EXPORT_OPTIONS,
} from "./types";
import { downloadBlob, downloadBuffer, downloadText } from "./download";
import {
  hasContent,
  toPlainText,
  toFountain,
  toMarkdown,
  toHtml,
  toRtf,
  toJson,
  toSpreadsheetRows,
  toCsv,
} from "./text-formats";
import { toDocx } from "./docx";
import { toXlsx } from "./xlsx";
import { toPdf } from "./pdf";

export async function exportProject(
  project: Project,
  format: ExportFormat,
  scope: ExportScope,
  chapterId?: string | null
): Promise<void> {
  const chapters = getExportChapters(project, scope, chapterId);
  const includeTitlePage = scope === "full";

  if (!hasContent(project, chapters)) {
    throw new Error("Nothing to export — add a title, writers, or script content first.");
  }

  const chapterTitle =
    scope === "chapter" ? chapters[0]?.title : undefined;
  const filename = buildFilename(project, format, scope, chapterTitle);
  const option = EXPORT_OPTIONS.find((o) => o.id === format)!;

  switch (format) {
    case "docx": {
      const blob = await toDocx(project, chapters, includeTitlePage);
      downloadBlob(blob, filename);
      break;
    }
    case "pdf": {
      const blob = toPdf(project, chapters, includeTitlePage);
      downloadBlob(blob, filename);
      break;
    }
    case "xlsx": {
      const buffer = toXlsx(project, chapters, includeTitlePage);
      downloadBuffer(buffer, filename, option.mimeType);
      break;
    }
    case "csv": {
      const csv = toCsv(toSpreadsheetRows(project, chapters, includeTitlePage));
      downloadText(csv, filename, option.mimeType);
      break;
    }
    case "txt":
      downloadText(toPlainText(project, chapters, includeTitlePage), filename, option.mimeType);
      break;
    case "fountain":
      downloadText(toFountain(project, chapters, includeTitlePage), filename, option.mimeType);
      break;
    case "html":
      downloadText(toHtml(project, chapters, includeTitlePage), filename, option.mimeType);
      break;
    case "rtf":
      downloadText(toRtf(project, chapters, includeTitlePage), filename, option.mimeType);
      break;
    case "md":
      downloadText(toMarkdown(project, chapters, includeTitlePage), filename, option.mimeType);
      break;
    case "json":
      downloadText(toJson(project, chapters), filename, option.mimeType);
      break;
    default:
      throw new Error(`Unsupported format: ${format}`);
  }
}

export { EXPORT_OPTIONS, type ExportFormat, type ExportScope } from "./types";
