"use client";

import { useState } from "react";
import {
  BookOpen,
  Plus,
  Pencil,
  Trash2,
  GripVertical,
  FileText,
} from "lucide-react";
import type { Chapter } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";
import { TITLE_PAGE_ID } from "@/lib/title-page";
import { useAppStore } from "@/store/useAppStore";

interface ChapterSidebarProps {
  projectId: string;
  chapters: Chapter[];
  activeChapterId: string | null;
}

export function ChapterSidebar({
  projectId,
  chapters,
  activeChapterId,
}: ChapterSidebarProps) {
  const setActiveChapter = useAppStore((s) => s.setActiveChapter);
  const addChapter = useAppStore((s) => s.addChapter);
  const updateChapter = useAppStore((s) => s.updateChapter);
  const deleteChapter = useAppStore((s) => s.deleteChapter);
  const setViewMode = useAppStore((s) => s.setViewMode);
  const viewMode = useAppStore((s) => s.viewMode);

  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const sorted = [...chapters].sort((a, b) => a.order - b.order);

  const handleAdd = () => {
    if (!newTitle.trim()) return;
    addChapter(projectId, newTitle.trim());
    setNewTitle("");
    setShowAdd(false);
  };

  const handleRename = (chapterId: string) => {
    if (!editTitle.trim()) return;
    updateChapter(projectId, chapterId, editTitle.trim());
    setEditingId(null);
  };

  return (
    <aside className="w-56 shrink-0 border-r border-border-subtle bg-bg-subtle flex flex-col">
      <div className="px-4 py-3 border-b border-border-subtle">
        <div className="flex items-center gap-2 text-fg-muted">
          <BookOpen className="w-4 h-4" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Chapters
          </span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-2 space-y-0.5">
        {/* Title Page — always first */}
        <button
          onClick={() => {
            setActiveChapter(TITLE_PAGE_ID);
            setViewMode("chapter");
            if (viewMode === "full") {
              document.getElementById("title-page")?.scrollIntoView({ behavior: "smooth" });
            }
          }}
          className={cn(
            "w-full flex items-center gap-2 px-2 py-2 rounded-lg text-sm transition-colors text-left",
            viewMode === "chapter" && activeChapterId === TITLE_PAGE_ID
              ? "bg-accent-muted border border-accent/20 text-accent font-medium"
              : "text-fg-muted hover:text-fg hover:bg-surface"
          )}
        >
          <FileText className="w-3.5 h-3.5 shrink-0" />
          Title Page
        </button>

        <div className="my-2 border-t border-border-subtle" />

        {sorted.map((chapter) => (
          <div
            key={chapter.id}
            className={cn(
              "group flex items-center gap-1 rounded-lg transition-colors",
              viewMode === "chapter" &&
                activeChapterId === chapter.id &&
                "bg-accent-muted border border-accent/20",
              viewMode === "full" && "opacity-60"
            )}
          >
            <GripVertical className="w-3 h-3 text-fg-subtle shrink-0 ml-1 opacity-0 group-hover:opacity-100" />
            {editingId === chapter.id ? (
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onBlur={() => handleRename(chapter.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleRename(chapter.id);
                  if (e.key === "Escape") setEditingId(null);
                }}
                className="flex-1 bg-surface text-sm text-fg px-2 py-1.5 rounded-lg outline-none border border-border-subtle"
                autoFocus
              />
            ) : (
              <button
                onClick={() => {
                  setActiveChapter(chapter.id);
                  if (viewMode === "full") {
                    document
                      .getElementById(`chapter-${chapter.id}`)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className={cn(
                  "flex-1 text-left px-2 py-2 text-sm truncate",
                  activeChapterId === chapter.id
                    ? "text-accent font-medium"
                    : "text-fg-muted hover:text-fg"
                )}
              >
                {chapter.title}
                {chapter.notes.length > 0 && (
                  <span className="ml-1 text-[10px] text-fg-subtle">
                    ({chapter.notes.length})
                  </span>
                )}
              </button>
            )}
            <div className="opacity-0 group-hover:opacity-100 flex shrink-0 pr-1">
              <button
                onClick={() => {
                  setEditingId(chapter.id);
                  setEditTitle(chapter.title);
                }}
                className="p-1 text-fg-subtle hover:text-fg"
                aria-label="Rename chapter"
              >
                <Pencil className="w-3 h-3" />
              </button>
              {chapters.length > 1 && (
                <button
                  onClick={() => deleteChapter(projectId, chapter.id)}
                  className="p-1 text-fg-subtle hover:text-danger"
                  aria-label="Delete chapter"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-2 border-t border-border-subtle">
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start"
          onClick={() => setShowAdd(true)}
        >
          <Plus className="w-4 h-4" />
          New Chapter
        </Button>
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="New Chapter">
        <div className="space-y-4">
          <Input
            id="chapter-title"
            label="Chapter Title"
            placeholder="e.g. Act II, Scene 3"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            autoFocus
          />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setShowAdd(false)}>
              Cancel
            </Button>
            <Button onClick={handleAdd} disabled={!newTitle.trim()}>
              Create Chapter
            </Button>
          </div>
        </div>
      </Modal>
    </aside>
  );
}
