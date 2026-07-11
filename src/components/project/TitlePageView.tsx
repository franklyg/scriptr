"use client";

import { useState, useEffect } from "react";
import { FileText } from "lucide-react";
import type { Project } from "@/types";
import { Input, Textarea } from "@/components/ui/Input";
import { parseWritersInput, writersToText } from "@/lib/title-page";
import { useAppStore } from "@/store/useAppStore";

interface TitlePageViewProps {
  project: Project;
  embedded?: boolean;
}

export function TitlePageView({ project, embedded }: TitlePageViewProps) {
  const updateProject = useAppStore((s) => s.updateProject);
  const [title, setTitle] = useState(project.title);
  const [writersText, setWritersText] = useState(writersToText(project.writers));

  useEffect(() => {
    setTitle(project.title);
    setWritersText(writersToText(project.writers));
  }, [project.id, project.title, project.writers]);

  const saveTitle = () => {
    const trimmed = title.trim();
    if (trimmed && trimmed !== project.title) {
      updateProject(project.id, { title: trimmed });
    } else {
      setTitle(project.title);
    }
  };

  const saveWriters = () => {
    const writers = parseWritersInput(writersText);
    const changed =
      writers.length !== project.writers.length ||
      writers.some((w, i) => w !== project.writers[i]);
    if (changed) {
      updateProject(project.id, { writers });
    }
  };

  const writers = parseWritersInput(writersText);
  const creditLabel =
    project.type === "play" ? "By" : "Written by";

  const page = (
    <div
      className={
        embedded
          ? "rounded-2xl border border-border-subtle bg-surface shadow-lg min-h-[7in] flex flex-col items-center justify-center p-12 relative"
          : "rounded-2xl border border-border-subtle bg-surface shadow-lg min-h-[9in] flex flex-col items-center justify-center p-12 relative"
      }
    >
      <div className="absolute top-4 right-4 text-[10px] uppercase tracking-wider text-fg-subtle">
        {project.type === "film" ? "Screenplay" : "Stage Play"}
      </div>

      <div className="w-full max-w-md space-y-8 text-center">
        <Input
          id={embedded ? "title-page-title-embedded" : "title-page-title"}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={saveTitle}
          onKeyDown={(e) => e.key === "Enter" && saveTitle()}
          placeholder="SCRIPT TITLE"
          className="text-center text-xl font-semibold uppercase tracking-wide border-0 bg-transparent focus:ring-0 font-display"
        />

        <div className="space-y-4">
          <p className="text-sm text-fg-muted font-mono">{creditLabel}</p>
          <Textarea
            id={embedded ? "title-page-writers-embedded" : "title-page-writers"}
            value={writersText}
            onChange={(e) => setWritersText(e.target.value)}
            onBlur={saveWriters}
            placeholder="Writer name (one per line)"
            rows={Math.max(2, writers.length || 2)}
            className="text-center font-mono border-0 bg-transparent focus:ring-0 resize-none"
          />
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div>
        <div className="mb-4">
          <h2 className="font-display text-2xl text-fg">Title Page</h2>
          <p className="text-xs text-fg-subtle mt-1">Title and writer credits</p>
        </div>
        {page}
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-bg-subtle/30">
      <div className="sticky top-0 z-10 glass-panel border-b border-border-subtle px-8 py-3">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-accent" />
          <h2 className="font-display text-lg text-fg">Title Page</h2>
        </div>
        <p className="text-xs text-fg-subtle mt-0.5">
          Appears at the start of your script and exports
        </p>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-10">
        {page}
        <p className="text-xs text-fg-subtle text-center mt-4">
          Edit the title and writer names above. Use one writer per line.
        </p>
      </div>
    </div>
  );
}
