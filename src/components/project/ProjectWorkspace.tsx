"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  Film,
  Theater,
  LayoutList,
  BookOpen,
  Save,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { ChapterSidebar } from "./ChapterSidebar";
import { ChapterView } from "./ChapterView";
import { FullView } from "./FullView";
import { TitlePageView } from "./TitlePageView";
import { ExportMenu } from "./ExportMenu";
import { TITLE_PAGE_ID, isTitlePageActive } from "@/lib/title-page";

interface ProjectWorkspaceProps {
  projectId: string;
}

export function ProjectWorkspace({ projectId }: ProjectWorkspaceProps) {
  const hydrate = useAppStore((s) => s.hydrate);
  const hydrated = useAppStore((s) => s.hydrated);
  const projects = useAppStore((s) => s.projects);
  const setActiveProject = useAppStore((s) => s.setActiveProject);
  const viewMode = useAppStore((s) => s.viewMode);
  const setViewMode = useAppStore((s) => s.setViewMode);
  const activeChapterId = useAppStore((s) => s.activeChapterId);

  useEffect(() => {
    if (!hydrated) hydrate();
  }, [hydrated, hydrate]);

  useEffect(() => {
    if (hydrated) setActiveProject(projectId);
  }, [hydrated, projectId, setActiveProject]);

  const project = projects.find((p) => p.id === projectId);
  const activeChapter = project?.chapters.find((c) => c.id === activeChapterId);

  if (!hydrated) {
    return (
      <div className="flex-1 flex items-center justify-center text-fg-muted">
        Loading...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-4 text-fg-muted app-mesh min-h-screen">
        <p>Project not found.</p>
        <Link href="/">
          <Button variant="secondary">Back to Dashboard</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-bg">
      <header className="shrink-0 flex items-center justify-between px-4 py-3 border-b border-border-subtle glass-panel">
        <div className="flex items-center gap-3 min-w-0">
          <Link href="/">
            <Button variant="ghost" size="sm">←</Button>
          </Link>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              {project.type === "film" ? (
                <Film className="w-4 h-4 text-accent shrink-0" />
              ) : (
                <Theater className="w-4 h-4 text-accent shrink-0" />
              )}
              <h1 className="text-base font-semibold text-fg truncate font-display">
                {project.title}
              </h1>
            </div>
            {project.description && (
              <p className="text-xs text-fg-subtle ml-6 truncate">{project.description}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="flex rounded-xl border border-border-subtle p-0.5 bg-bg-subtle">
            <button
              onClick={() => setViewMode("chapter")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
                viewMode === "chapter"
                  ? "bg-accent text-accent-fg shadow-sm"
                  : "text-fg-muted hover:text-fg"
              )}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Chapter
            </button>
            <button
              onClick={() => setViewMode("full")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
                viewMode === "full"
                  ? "bg-accent text-accent-fg shadow-sm"
                  : "text-fg-muted hover:text-fg"
              )}
            >
              <LayoutList className="w-3.5 h-3.5" />
              Full Script
            </button>
          </div>
          <ExportMenu
            project={project}
            scope={viewMode === "chapter" ? "chapter" : "full"}
            activeChapterId={activeChapterId}
          />
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-fg-subtle px-2">
            <Save className="w-3.5 h-3.5 text-success" />
            Auto-saved
          </div>
          <Link href="/settings">
            <Button variant="ghost" size="sm" aria-label="Settings">
              <Settings className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        <ChapterSidebar
          projectId={project.id}
          chapters={project.chapters}
          activeChapterId={activeChapterId}
        />

        {viewMode === "chapter" && isTitlePageActive(activeChapterId) ? (
          <TitlePageView project={project} />
        ) : viewMode === "chapter" && activeChapter ? (
          <ChapterView projectId={project.id} chapter={activeChapter} />
        ) : viewMode === "full" ? (
          <FullView project={project} chapters={project.chapters} />
        ) : (
          <div className="flex-1 flex items-center justify-center text-fg-muted">
            Select a chapter to begin writing.
          </div>
        )}
      </div>
    </div>
  );
}
