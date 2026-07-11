"use client";

import { useState, useRef, useEffect } from "react";
import {
  Download,
  FileText,
  Sheet,
  Clapperboard,
  FileCode,
  ChevronDown,
  Loader2,
  Check,
} from "lucide-react";
import type { Project } from "@/types";
import type { ExportFormat, ExportScope } from "@/lib/export";
import { exportProject, EXPORT_OPTIONS } from "@/lib/export";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface ExportMenuProps {
  project: Project;
  scope: ExportScope;
  activeChapterId?: string | null;
}

const CATEGORY_META = {
  document: { label: "Documents", icon: FileText },
  spreadsheet: { label: "Spreadsheets", icon: Sheet },
  screenplay: { label: "Screenplay Formats", icon: Clapperboard },
  other: { label: "Other", icon: FileCode },
} as const;

export function ExportMenu({ project, scope, activeChapterId }: ExportMenuProps) {
  const [open, setOpen] = useState(false);
  const [exportScope, setExportScope] = useState<ExportScope>(scope);
  const [loading, setLoading] = useState<ExportFormat | null>(null);
  const [success, setSuccess] = useState<ExportFormat | null>(null);
  const [error, setError] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setExportScope(scope);
  }, [scope]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const handleExport = async (format: ExportFormat) => {
    setLoading(format);
    setError(null);
    setSuccess(null);
    try {
      await exportProject(
        project,
        format,
        exportScope,
        exportScope === "chapter" ? activeChapterId : null
      );
      setSuccess(format);
      setTimeout(() => {
        setSuccess(null);
        setOpen(false);
      }, 1200);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Export failed");
    } finally {
      setLoading(null);
    }
  };

  const activeChapter = project.chapters.find((c) => c.id === activeChapterId);
  const categories = Object.keys(CATEGORY_META) as Array<keyof typeof CATEGORY_META>;

  return (
    <div className="relative" ref={menuRef}>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
      >
        <Download className="w-4 h-4" />
        <span className="hidden sm:inline">Export</span>
        <ChevronDown
          className={cn("w-3.5 h-3.5 transition-transform", open && "rotate-180")}
        />
      </Button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 rounded-2xl border border-border-subtle bg-surface shadow-2xl shadow-black/30 z-50 overflow-hidden">
          <div className="px-4 py-3 border-b border-border-subtle bg-bg-subtle">
            <p className="text-sm font-medium text-fg">Download Script</p>
            <p className="text-xs text-fg-subtle mt-0.5 truncate">{project.title}</p>
          </div>

          {/* Scope toggle */}
          <div className="px-3 py-2 border-b border-border-subtle">
            <div className="flex rounded-lg border border-border-subtle p-0.5 bg-bg">
              <button
                onClick={() => setExportScope("full")}
                className={cn(
                  "flex-1 py-1.5 rounded-md text-xs font-medium transition-colors",
                  exportScope === "full"
                    ? "bg-accent text-accent-fg"
                    : "text-fg-muted hover:text-fg"
                )}
              >
                Full Script
              </button>
              <button
                onClick={() => setExportScope("chapter")}
                disabled={!activeChapterId}
                className={cn(
                  "flex-1 py-1.5 rounded-md text-xs font-medium transition-colors truncate px-1",
                  exportScope === "chapter"
                    ? "bg-accent text-accent-fg"
                    : "text-fg-muted hover:text-fg",
                  !activeChapterId && "opacity-40 cursor-not-allowed"
                )}
              >
                {activeChapter ? activeChapter.title : "Chapter"}
              </button>
            </div>
          </div>

          <div className="max-h-80 overflow-y-auto py-1">
            {categories.map((cat) => {
              const options = EXPORT_OPTIONS.filter((o) => o.category === cat);
              const Icon = CATEGORY_META[cat].icon;
              return (
                <div key={cat}>
                  <div className="flex items-center gap-1.5 px-4 py-2">
                    <Icon className="w-3.5 h-3.5 text-fg-subtle" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-fg-subtle">
                      {CATEGORY_META[cat].label}
                    </span>
                  </div>
                  {options.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleExport(option.id)}
                      disabled={loading !== null}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-surface-hover transition-colors text-left disabled:opacity-60"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-fg font-medium">
                            {option.label}
                          </span>
                          <span className="text-[10px] text-fg-subtle uppercase">
                            .{option.extension}
                          </span>
                          {option.googleDocs && (
                            <span className="text-[9px] px-1 py-0.5 rounded bg-accent-muted text-accent">
                              Docs
                            </span>
                          )}
                          {option.googleSheets && (
                            <span className="text-[9px] px-1 py-0.5 rounded bg-accent-muted text-accent">
                              Sheets
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-fg-subtle truncate">
                          {option.description}
                        </p>
                      </div>
                      {loading === option.id ? (
                        <Loader2 className="w-4 h-4 text-accent animate-spin shrink-0" />
                      ) : success === option.id ? (
                        <Check className="w-4 h-4 text-success shrink-0" />
                      ) : (
                        <Download className="w-4 h-4 text-fg-subtle shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              );
            })}
          </div>

          {error && (
            <div className="px-4 py-2 border-t border-border-subtle bg-danger/10">
              <p className="text-xs text-danger">{error}</p>
            </div>
          )}

          <div className="px-4 py-2.5 border-t border-border-subtle bg-bg-subtle">
            <p className="text-[10px] text-fg-subtle leading-relaxed">
              Upload .docx, .rtf, or .html to Google Docs. Upload .xlsx or .csv to Google Sheets.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
