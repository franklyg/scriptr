export type ElementType =
  | "scene-heading"
  | "action"
  | "character"
  | "dialogue"
  | "parenthetical"
  | "transition";

export type ProjectType = "film" | "play";

export type ViewMode = "chapter" | "full";

export interface ScriptElement {
  id: string;
  type: ElementType;
  content: string;
}

export interface Note {
  id: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface Chapter {
  id: string;
  title: string;
  order: number;
  elements: ScriptElement[];
  notes: Note[];
}

export interface Project {
  id: string;
  title: string;
  type: ProjectType;
  description?: string;
  writers: string[];
  chapters: Chapter[];
  createdAt: string;
  updatedAt: string;
}

export const ELEMENT_LABELS: Record<ElementType, string> = {
  "scene-heading": "Scene Heading",
  action: "Action",
  character: "Character",
  dialogue: "Dialogue",
  parenthetical: "Parenthetical",
  transition: "Transition",
};

export const ELEMENT_ORDER: ElementType[] = [
  "scene-heading",
  "action",
  "character",
  "dialogue",
  "parenthetical",
  "transition",
];
