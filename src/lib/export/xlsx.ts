import * as XLSX from "xlsx";
import type { Chapter, Project } from "@/types";
import { toNotesRows, toSpreadsheetRows } from "./text-formats";

export function toXlsx(
  project: Project,
  chapters: Chapter[],
  includeTitlePage = true
): ArrayBuffer {
  const wb = XLSX.utils.book_new();

  if (includeTitlePage) {
    const titleRows: string[][] = [["Title", project.title]];
    project.writers.forEach((writer, i) => {
      titleRows.push([`Writer ${i + 1}`, writer]);
    });
    const titleSheet = XLSX.utils.aoa_to_sheet(titleRows);
    titleSheet["!cols"] = [{ wch: 14 }, { wch: 40 }];
    XLSX.utils.book_append_sheet(wb, titleSheet, "Title Page");
  }

  const scriptSheet = XLSX.utils.aoa_to_sheet(
    toSpreadsheetRows(project, chapters, includeTitlePage)
  );
  XLSX.utils.book_append_sheet(wb, scriptSheet, "Script");

  const notesRows = toNotesRows(chapters);
  if (notesRows.length > 1) {
    const notesSheet = XLSX.utils.aoa_to_sheet(notesRows);
    XLSX.utils.book_append_sheet(wb, notesSheet, "Notes");
  }

  scriptSheet["!cols"] = [{ wch: 20 }, { wch: 8 }, { wch: 16 }, { wch: 60 }];
  if (notesRows.length > 1) {
    const notesSheet = wb.Sheets["Notes"];
    if (notesSheet) notesSheet["!cols"] = [{ wch: 20 }, { wch: 60 }, { wch: 22 }];
  }

  return XLSX.write(wb, { bookType: "xlsx", type: "array" }) as ArrayBuffer;
}
