"use client";

import { useState } from "react";
import { Plus, StickyNote, Trash2 } from "lucide-react";
import type { Chapter } from "@/types";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Input";
import { formatDate } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";

interface NotesPanelProps {
  projectId: string;
  chapter: Chapter;
}

export function NotesPanel({ projectId, chapter }: NotesPanelProps) {
  const addNote = useAppStore((s) => s.addNote);
  const updateNote = useAppStore((s) => s.updateNote);
  const deleteNote = useAppStore((s) => s.deleteNote);
  const [newNoteId, setNewNoteId] = useState<string | null>(null);

  const handleAdd = () => {
    const id = addNote(projectId, chapter.id);
    setNewNoteId(id);
  };

  return (
    <div className="flex flex-col h-full bg-bg-subtle">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border-subtle">
        <div className="flex items-center gap-2 min-w-0">
          <StickyNote className="w-4 h-4 text-accent shrink-0" />
          <h3 className="text-sm font-semibold text-fg truncate">Notes & Ideas</h3>
        </div>
        <Button variant="ghost" size="sm" onClick={handleAdd}>
          <Plus className="w-4 h-4" />
        </Button>
      </div>
      <p className="px-4 py-2 text-xs text-fg-subtle border-b border-border-subtle truncate">
        {chapter.title}
      </p>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {chapter.notes.length === 0 ? (
          <div className="text-center py-10 text-fg-muted text-sm">
            <StickyNote className="w-8 h-8 mx-auto mb-3 text-fg-subtle opacity-50" />
            <p>Jot down ideas for this chapter.</p>
            <p className="text-xs mt-1 text-fg-subtle">
              Character arcs, plot beats, dialogue snippets...
            </p>
          </div>
        ) : (
          chapter.notes.map((note) => (
            <div
              key={note.id}
              className="group rounded-xl bg-surface border border-border-subtle p-3 hover:border-accent/20 transition-colors"
            >
              <Textarea
                value={note.content}
                onChange={(e) =>
                  updateNote(projectId, chapter.id, note.id, e.target.value)
                }
                placeholder="Write your idea..."
                rows={3}
                autoFocus={newNoteId === note.id}
                onFocus={() => setNewNoteId(null)}
                className="border-0 bg-transparent p-0 focus:ring-0 text-sm"
              />
              <div className="flex items-center justify-between mt-2">
                <span className="text-[10px] text-fg-subtle">
                  {formatDate(note.updatedAt)}
                </span>
                <button
                  onClick={() => deleteNote(projectId, chapter.id, note.id)}
                  className="opacity-0 group-hover:opacity-100 text-fg-subtle hover:text-danger transition-all p-1"
                  aria-label="Delete note"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
