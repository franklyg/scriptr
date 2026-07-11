import { v4 as uuidv4 } from "uuid";
import type { ScriptElement, ElementType, Chapter, Note } from "@/types";

export function generateId(): string {
  return uuidv4();
}

export function createScriptElement(
  type: ElementType = "action",
  content = ""
): ScriptElement {
  return { id: generateId(), type, content };
}

export function createNote(content = ""): Note {
  const now = new Date().toISOString();
  return { id: generateId(), content, createdAt: now, updatedAt: now };
}

export function createChapter(title: string, order: number): Chapter {
  return {
    id: generateId(),
    title,
    order,
    elements: [createScriptElement("scene-heading")],
    notes: [],
  };
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
