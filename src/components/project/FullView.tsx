"use client";

import type { Project } from "@/types";
import { StickyNote } from "lucide-react";
import { ScriptEditor } from "@/components/editor/ScriptEditor";
import { TitlePageView } from "./TitlePageView";
import { formatDate } from "@/lib/utils";

interface FullViewProps {
  project: Project;
  chapters: Project["chapters"];
}

export function FullView({ project, chapters }: FullViewProps) {
  const sorted = [...chapters].sort((a, b) => a.order - b.order);

  return (
    <div className="flex-1 overflow-y-auto bg-bg-subtle/50">
      <div className="max-w-4xl mx-auto py-8 px-6 space-y-12">
        {/* Title page preview in full script view */}
        <section id="title-page" className="scroll-mt-20">
          <TitlePageView project={project} embedded />
        </section>

        {sorted.map((chapter) => (
          <section
            key={chapter.id}
            id={`chapter-${chapter.id}`}
            className="scroll-mt-20"
          >
            <div className="mb-6 pb-4 border-b border-border-subtle">
              <h2 className="font-display text-2xl text-fg">{chapter.title}</h2>
              <p className="text-xs text-fg-subtle mt-1">
                {chapter.elements.filter((e) => e.content.trim()).length} script lines
              </p>
            </div>

            {chapter.notes.length > 0 && (
              <div className="mb-8 rounded-2xl bg-accent-muted border border-accent/20 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <StickyNote className="w-4 h-4 text-accent" />
                  <h3 className="text-sm font-semibold text-accent uppercase tracking-wider">
                    Notes & Ideas
                  </h3>
                </div>
                <div className="space-y-3">
                  {chapter.notes.map((note) => (
                    <div
                      key={note.id}
                      className="rounded-xl bg-surface border border-border-subtle p-4"
                    >
                      <p className="text-sm text-fg-muted whitespace-pre-wrap leading-relaxed">
                        {note.content || (
                          <span className="text-fg-subtle italic">Empty note</span>
                        )}
                      </p>
                      <span className="text-[10px] text-fg-subtle mt-2 block">
                        {formatDate(note.updatedAt)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-border-subtle bg-surface/50 overflow-hidden">
              <ScriptEditor projectId={project.id} chapter={chapter} />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
