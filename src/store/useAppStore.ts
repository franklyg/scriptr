"use client";

import { create } from "zustand";
import type { Project, Chapter, ScriptElement, Note, ViewMode, ProjectType } from "@/types";
import { createChapter, createNote, createScriptElement, generateId } from "@/lib/utils";
import { loadProjects, saveProjects, loadActiveProjectId, saveActiveProjectId } from "@/lib/storage";
import { autoFormatContent, detectElementType } from "@/lib/screenplay";
import { TITLE_PAGE_ID } from "@/lib/title-page";

interface AppState {
  projects: Project[];
  activeProjectId: string | null;
  activeChapterId: string | null;
  viewMode: ViewMode;
  hydrated: boolean;

  hydrate: () => void;
  createProject: (title: string, type: ProjectType, description?: string, writers?: string[]) => string;
  deleteProject: (id: string) => void;
  updateProject: (id: string, updates: Partial<Pick<Project, "title" | "description" | "type" | "writers">>) => void;
  setActiveProject: (id: string | null) => void;
  setActiveChapter: (id: string | null) => void;
  setViewMode: (mode: ViewMode) => void;

  addChapter: (projectId: string, title: string) => void;
  updateChapter: (projectId: string, chapterId: string, title: string) => void;
  deleteChapter: (projectId: string, chapterId: string) => void;
  reorderChapters: (projectId: string, chapterIds: string[]) => void;

  updateElement: (projectId: string, chapterId: string, elementId: string, content: string) => void;
  updateElementType: (projectId: string, chapterId: string, elementId: string, type: ScriptElement["type"]) => void;
  addElement: (projectId: string, chapterId: string, afterId?: string, type?: ScriptElement["type"]) => string;
  deleteElement: (projectId: string, chapterId: string, elementId: string) => void;
  mergeElements: (projectId: string, chapterId: string, elementId: string, previousId: string) => void;

  addNote: (projectId: string, chapterId: string, content?: string) => string;
  updateNote: (projectId: string, chapterId: string, noteId: string, content: string) => void;
  deleteNote: (projectId: string, chapterId: string, noteId: string) => void;

  getActiveProject: () => Project | undefined;
  getActiveChapter: () => Chapter | undefined;
}

function touchProject(project: Project): Project {
  return { ...project, updatedAt: new Date().toISOString() };
}

function updateProjectChapters(
  projects: Project[],
  projectId: string,
  updater: (chapters: Chapter[]) => Chapter[]
): Project[] {
  return projects.map((p) =>
    p.id === projectId ? touchProject({ ...p, chapters: updater(p.chapters) }) : p
  );
}

export const useAppStore = create<AppState>((set, get) => ({
  projects: [],
  activeProjectId: null,
  activeChapterId: null,
  viewMode: "chapter",
  hydrated: false,

  hydrate: () => {
    const projects = loadProjects();
    const activeProjectId = loadActiveProjectId();
    const activeProject = projects.find((p) => p.id === activeProjectId);
    const activeChapterId = activeProject?.chapters[0]?.id ?? null;
    set({ projects, activeProjectId, activeChapterId, hydrated: true });
  },

  createProject: (title, type, description, writers = []) => {
    const now = new Date().toISOString();
    const chapter = createChapter("Act I", 0);
    const project: Project = {
      id: generateId(),
      title,
      type,
      description,
      writers,
      chapters: [chapter],
      createdAt: now,
      updatedAt: now,
    };
    const projects = [...get().projects, project];
    saveProjects(projects);
    saveActiveProjectId(project.id);
    set({
      projects,
      activeProjectId: project.id,
      activeChapterId: TITLE_PAGE_ID,
    });
    return project.id;
  },

  deleteProject: (id) => {
    const projects = get().projects.filter((p) => p.id !== id);
    saveProjects(projects);
    const { activeProjectId } = get();
    if (activeProjectId === id) {
      saveActiveProjectId(null);
      set({ projects, activeProjectId: null, activeChapterId: null });
    } else {
      set({ projects });
    }
  },

  updateProject: (id, updates) => {
    const projects = get().projects.map((p) =>
      p.id === id ? touchProject({ ...p, ...updates }) : p
    );
    saveProjects(projects);
    set({ projects });
  },

  setActiveProject: (id) => {
    saveActiveProjectId(id);
    const project = get().projects.find((p) => p.id === id);
    set({
      activeProjectId: id,
      activeChapterId: project?.chapters[0]?.id ?? null,
    });
  },

  setActiveChapter: (id) => set({ activeChapterId: id }),
  setViewMode: (mode) => set({ viewMode: mode }),

  addChapter: (projectId, title) => {
    const project = get().projects.find((p) => p.id === projectId);
    if (!project) return;
    const chapter = createChapter(title, project.chapters.length);
    const projects = updateProjectChapters(get().projects, projectId, (chapters) => [
      ...chapters,
      chapter,
    ]);
    saveProjects(projects);
    set({ projects, activeChapterId: chapter.id });
  },

  updateChapter: (projectId, chapterId, title) => {
    const projects = updateProjectChapters(get().projects, projectId, (chapters) =>
      chapters.map((c) => (c.id === chapterId ? { ...c, title } : c))
    );
    saveProjects(projects);
    set({ projects });
  },

  deleteChapter: (projectId, chapterId) => {
    const project = get().projects.find((p) => p.id === projectId);
    if (!project || project.chapters.length <= 1) return;
    const projects = updateProjectChapters(get().projects, projectId, (chapters) =>
      chapters.filter((c) => c.id !== chapterId).map((c, i) => ({ ...c, order: i }))
    );
    saveProjects(projects);
    const { activeChapterId } = get();
    const updated = projects.find((p) => p.id === projectId);
    set({
      projects,
      activeChapterId:
        activeChapterId === chapterId
          ? updated?.chapters[0]?.id ?? null
          : activeChapterId,
    });
  },

  reorderChapters: (projectId, chapterIds) => {
    const project = get().projects.find((p) => p.id === projectId);
    if (!project) return;
    const reordered = chapterIds
      .map((id, i) => {
        const ch = project.chapters.find((c) => c.id === id);
        return ch ? { ...ch, order: i } : null;
      })
      .filter(Boolean) as Chapter[];
    const projects = updateProjectChapters(get().projects, projectId, () => reordered);
    saveProjects(projects);
    set({ projects });
  },

  updateElement: (projectId, chapterId, elementId, content) => {
    const projects = updateProjectChapters(get().projects, projectId, (chapters) =>
      chapters.map((ch) => {
        if (ch.id !== chapterId) return ch;
        const idx = ch.elements.findIndex((e) => e.id === elementId);
        const current = ch.elements[idx];
        const detected = detectElementType(content, current?.type);
        return {
          ...ch,
          elements: ch.elements.map((e) =>
            e.id === elementId
              ? { ...e, content: autoFormatContent(detected, content), type: detected }
              : e
          ),
        };
      })
    );
    saveProjects(projects);
    set({ projects });
  },

  updateElementType: (projectId, chapterId, elementId, type) => {
    const projects = updateProjectChapters(get().projects, projectId, (chapters) =>
      chapters.map((ch) =>
        ch.id === chapterId
          ? {
              ...ch,
              elements: ch.elements.map((e) =>
                e.id === elementId
                  ? { ...e, type, content: autoFormatContent(type, e.content) }
                  : e
              ),
            }
          : ch
      )
    );
    saveProjects(projects);
    set({ projects });
  },

  addElement: (projectId, chapterId, afterId, type = "action") => {
    const newEl = createScriptElement(type);
    const projects = updateProjectChapters(get().projects, projectId, (chapters) =>
      chapters.map((ch) => {
        if (ch.id !== chapterId) return ch;
        if (!afterId) return { ...ch, elements: [...ch.elements, newEl] };
        const idx = ch.elements.findIndex((e) => e.id === afterId);
        const elements = [...ch.elements];
        elements.splice(idx + 1, 0, newEl);
        return { ...ch, elements };
      })
    );
    saveProjects(projects);
    set({ projects });
    return newEl.id;
  },

  deleteElement: (projectId, chapterId, elementId) => {
    const projects = updateProjectChapters(get().projects, projectId, (chapters) =>
      chapters.map((ch) => {
        if (ch.id !== chapterId) return ch;
        if (ch.elements.length <= 1) return ch;
        return { ...ch, elements: ch.elements.filter((e) => e.id !== elementId) };
      })
    );
    saveProjects(projects);
    set({ projects });
  },

  mergeElements: (projectId, chapterId, elementId, previousId) => {
    const projects = updateProjectChapters(get().projects, projectId, (chapters) =>
      chapters.map((ch) => {
        if (ch.id !== chapterId) return ch;
        const idx = ch.elements.findIndex((e) => e.id === elementId);
        const prevIdx = ch.elements.findIndex((e) => e.id === previousId);
        if (idx <= 0 || prevIdx !== idx - 1) return ch;
        const elements = [...ch.elements];
        const merged = {
          ...elements[prevIdx],
          content: elements[prevIdx].content + elements[idx].content,
        };
        elements.splice(idx, 1);
        elements[prevIdx] = merged;
        return { ...ch, elements };
      })
    );
    saveProjects(projects);
    set({ projects });
  },

  addNote: (projectId, chapterId, content = "") => {
    const note = createNote(content);
    const projects = updateProjectChapters(get().projects, projectId, (chapters) =>
      chapters.map((ch) =>
        ch.id === chapterId ? { ...ch, notes: [...ch.notes, note] } : ch
      )
    );
    saveProjects(projects);
    set({ projects });
    return note.id;
  },

  updateNote: (projectId, chapterId, noteId, content) => {
    const projects = updateProjectChapters(get().projects, projectId, (chapters) =>
      chapters.map((ch) =>
        ch.id === chapterId
          ? {
              ...ch,
              notes: ch.notes.map((n) =>
                n.id === noteId
                  ? { ...n, content, updatedAt: new Date().toISOString() }
                  : n
              ),
            }
          : ch
      )
    );
    saveProjects(projects);
    set({ projects });
  },

  deleteNote: (projectId, chapterId, noteId) => {
    const projects = updateProjectChapters(get().projects, projectId, (chapters) =>
      chapters.map((ch) =>
        ch.id === chapterId
          ? { ...ch, notes: ch.notes.filter((n) => n.id !== noteId) }
          : ch
      )
    );
    saveProjects(projects);
    set({ projects });
  },

  getActiveProject: () => {
    const { projects, activeProjectId } = get();
    return projects.find((p) => p.id === activeProjectId);
  },

  getActiveChapter: () => {
    const project = get().getActiveProject();
    const { activeChapterId } = get();
    return project?.chapters.find((c) => c.id === activeChapterId);
  },
}));
