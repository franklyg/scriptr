"use client";

import { useState } from "react";
import type { Chapter, ElementType } from "@/types";
import { ScriptEditor } from "@/components/editor/ScriptEditor";
import { FormatToolbar } from "@/components/editor/FormatToolbar";
import { NotesPanel } from "./NotesPanel";

interface ChapterViewProps {
  projectId: string;
  chapter: Chapter;
}

export function ChapterView({ projectId, chapter }: ChapterViewProps) {
  const [activeType, setActiveType] = useState<ElementType | null>(null);

  return (
    <div className="flex flex-1 min-h-0">
      <div className="flex-1 flex flex-col min-h-0 bg-bg-subtle/30">
        <div className="sticky top-0 z-10 glass-panel border-b border-border-subtle px-8 py-3">
          <h2 className="font-display text-lg text-fg">{chapter.title}</h2>
          <p className="text-xs text-fg-subtle mt-0.5">
            {chapter.elements.filter((e) => e.content.trim()).length} lines ·{" "}
            {chapter.notes.length} notes
          </p>
        </div>
        <div className="flex-1 overflow-y-auto">
          <ScriptEditor
            projectId={projectId}
            chapter={chapter}
            onActiveTypeChange={setActiveType}
          />
        </div>
        <FormatToolbar activeType={activeType} />
      </div>
      <div className="w-80 shrink-0 border-l border-border-subtle">
        <NotesPanel projectId={projectId} chapter={chapter} />
      </div>
    </div>
  );
}
