"use client";

import { useState, useEffect } from "react";
import type { Chapter, ElementType } from "@/types";
import { ScriptLine } from "./ScriptLine";
import { useAppStore } from "@/store/useAppStore";

interface ScriptEditorProps {
  projectId: string;
  chapter: Chapter;
  focusElementId?: string | null;
  onFocusClear?: () => void;
  onActiveTypeChange?: (type: ElementType | null) => void;
}

export function ScriptEditor({
  projectId,
  chapter,
  focusElementId,
  onFocusClear,
  onActiveTypeChange,
}: ScriptEditorProps) {
  const [localFocusId, setLocalFocusId] = useState<string | null>(null);
  const updateElement = useAppStore((s) => s.updateElement);
  const updateElementType = useAppStore((s) => s.updateElementType);
  const addElement = useAppStore((s) => s.addElement);
  const deleteElement = useAppStore((s) => s.deleteElement);
  const mergeElements = useAppStore((s) => s.mergeElements);

  const activeFocusId = focusElementId ?? localFocusId;

  useEffect(() => {
    const focused = chapter.elements.find((e) => e.id === activeFocusId);
    onActiveTypeChange?.(focused?.type ?? null);
  }, [activeFocusId, chapter.elements, onActiveTypeChange]);

  return (
    <div className="script-editor max-w-3xl mx-auto px-8 py-6">
      {chapter.elements.map((element, index) => (
        <ScriptLine
          key={element.id}
          element={element}
          index={index}
          autoFocus={activeFocusId === element.id}
          onChange={(content) =>
            updateElement(projectId, chapter.id, element.id, content)
          }
          onTypeChange={(type) => {
            updateElementType(projectId, chapter.id, element.id, type);
            if (activeFocusId === element.id) onActiveTypeChange?.(type);
          }}
          onEnter={(newId) => {
            setLocalFocusId(newId);
            onFocusClear?.();
          }}
          onBackspace={() => {
            const prev = chapter.elements[index - 1];
            if (prev) {
              mergeElements(projectId, chapter.id, element.id, prev.id);
              setLocalFocusId(prev.id);
            } else {
              deleteElement(projectId, chapter.id, element.id);
            }
          }}
          onAddElement={(afterId, type) =>
            addElement(projectId, chapter.id, afterId, type)
          }
          onFocus={() => setLocalFocusId(element.id)}
        />
      ))}
    </div>
  );
}
