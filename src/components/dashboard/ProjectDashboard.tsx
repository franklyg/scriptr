"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Film, Theater, Trash2, PenLine, Clock, Sparkles } from "lucide-react";
import type { ProjectType } from "@/types";
import { AppHeader } from "@/components/layout/AppHeader";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { formatDate, cn } from "@/lib/utils";
import { parseWritersInput } from "@/lib/title-page";
import { useAppStore } from "@/store/useAppStore";
import { useSettingsStore } from "@/store/useSettingsStore";

export function ProjectDashboard() {
  const router = useRouter();
  const hydrate = useAppStore((s) => s.hydrate);
  const hydrated = useAppStore((s) => s.hydrated);
  const projects = useAppStore((s) => s.projects);
  const createProject = useAppStore((s) => s.createProject);
  const deleteProject = useAppStore((s) => s.deleteProject);
  const displayName = useSettingsStore((s) => s.displayName);

  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState("");
  const [writers, setWriters] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<ProjectType>("film");

  useEffect(() => {
    if (!hydrated) hydrate();
  }, [hydrated, hydrate]);

  useEffect(() => {
    if (showCreate && displayName && !writers) {
      setWriters(displayName);
    }
  }, [showCreate, displayName, writers]);

  const handleCreate = () => {
    if (!title.trim()) return;
    const writerList = parseWritersInput(writers);
    const id = createProject(
      title.trim(),
      type,
      description.trim() || undefined,
      writerList
    );
    setTitle("");
    setWriters("");
    setDescription("");
    setType("film");
    setShowCreate(false);
    router.push(`/project/${id}`);
  };

  const sorted = [...projects].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );

  return (
    <div className="min-h-screen app-mesh">
      <AppHeader
        subtitle="Professional script writing for film & stage"
        actions={
          <Button onClick={() => setShowCreate(true)}>
            <Plus className="w-4 h-4" />
            New Project
          </Button>
        }
      />

      <main className="max-w-5xl mx-auto px-6 py-10">
        {displayName && (
          <p className="text-fg-muted text-sm mb-6">
            Welcome back, <span className="text-fg font-medium">{displayName}</span>
          </p>
        )}

        {!hydrated ? (
          <div className="text-center py-20 text-fg-muted">Loading projects...</div>
        ) : sorted.length === 0 ? (
          <div className="text-center py-16 max-w-lg mx-auto">
            <div className="relative w-20 h-20 mx-auto mb-8">
              <div className="absolute inset-0 rounded-2xl bg-accent/20 blur-xl" />
              <div className="relative w-20 h-20 rounded-2xl bg-surface border border-border-subtle flex items-center justify-center">
                <PenLine className="w-9 h-9 text-accent" />
              </div>
            </div>
            <h2 className="font-display text-3xl text-fg mb-3">
              Write your story
            </h2>
            <p className="text-fg-muted mb-8 leading-relaxed">
              Create screenplays or stage plays with industry-standard formatting,
              chapters, and chapter-specific notes.
            </p>
            <Button size="lg" onClick={() => setShowCreate(true)}>
              <Plus className="w-5 h-5" />
              Create Your First Project
            </Button>
            <Link
              href="/settings"
              className="inline-flex items-center gap-1.5 mt-6 text-sm text-fg-subtle hover:text-accent transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              Customize your theme in Settings
            </Link>
          </div>
        ) : (
          <div>
            <div className="flex items-end justify-between mb-6">
              <div>
                <h2 className="font-display text-2xl text-fg">Your Projects</h2>
                <p className="text-sm text-fg-muted mt-1">
                  {sorted.length} project{sorted.length !== 1 ? "s" : ""}
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {sorted.map((project) => {
                const lineCount = project.chapters.reduce(
                  (sum, ch) =>
                    sum + ch.elements.filter((e) => e.content.trim()).length,
                  0
                );
                const noteCount = project.chapters.reduce(
                  (sum, ch) => sum + ch.notes.length,
                  0
                );

                return (
                  <div
                    key={project.id}
                    className="group relative rounded-2xl border border-border-subtle bg-surface/60 card-glow"
                  >
                    <Link href={`/project/${project.id}`} className="block p-5">
                      <div className="flex items-start gap-4">
                        <div
                          className={cn(
                            "w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border",
                            project.type === "film"
                              ? "bg-accent/10 text-accent border-accent/20"
                              : "bg-accent/10 text-accent border-accent/20"
                          )}
                        >
                          {project.type === "film" ? (
                            <Film className="w-5 h-5" />
                          ) : (
                            <Theater className="w-5 h-5" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-fg truncate group-hover:text-accent transition-colors">
                            {project.title}
                          </h3>
                          {project.description && (
                            <p className="text-sm text-fg-muted mt-1 line-clamp-2">
                              {project.description}
                            </p>
                          )}
                          {project.writers.length > 0 && (
                            <p className="text-xs text-fg-subtle mt-1">
                              by {project.writers.join(", ")}
                            </p>
                          )}
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-3 text-xs text-fg-subtle">
                            <span>
                              {project.chapters.length} chapter
                              {project.chapters.length !== 1 ? "s" : ""}
                            </span>
                            <span>{lineCount} lines</span>
                            {noteCount > 0 && <span>{noteCount} notes</span>}
                            <span className="flex items-center gap-1 ml-auto">
                              <Clock className="w-3 h-3" />
                              {formatDate(project.updatedAt)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        if (confirm(`Delete "${project.title}"? This cannot be undone.`)) {
                          deleteProject(project.id);
                        }
                      }}
                      className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 p-2 text-fg-subtle hover:text-danger transition-all rounded-lg hover:bg-surface-hover"
                      aria-label="Delete project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="New Project">
        <div className="space-y-5">
          <Input
            id="project-title"
            label="Script Title"
            placeholder="Untitled Screenplay"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
          <Textarea
            id="project-writers"
            label="Writer Name(s)"
            placeholder="One writer per line"
            value={writers}
            onChange={(e) => setWriters(e.target.value)}
            rows={2}
          />
          <Textarea
            id="project-desc"
            label="Logline / Description (optional)"
            placeholder="A brief logline or description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
          />
          <div>
            <label className="block text-sm font-medium text-fg-muted mb-2">
              Script Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(["film", "play"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-xl border transition-colors",
                    type === t
                      ? "border-accent/50 bg-accent-muted text-accent"
                      : "border-border-subtle text-fg-muted hover:border-border hover:bg-surface-hover"
                  )}
                >
                  {t === "film" ? (
                    <Film className="w-5 h-5" />
                  ) : (
                    <Theater className="w-5 h-5" />
                  )}
                  <div className="text-left">
                    <div className="text-sm font-medium capitalize">{t}</div>
                    <div className="text-xs opacity-70">
                      {t === "film" ? "Screenplay" : "Stage script"}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setShowCreate(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreate} disabled={!title.trim()}>
              Create Project
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
