"use client";

import { useRef, useEffect, useCallback } from "react";
import type { ScriptElement } from "@/types";
import { ELEMENT_LABELS } from "@/types";
import { getNextTypeOnEnter, getNextElementType } from "@/lib/screenplay";
import { getTypeFromKeyboardEvent } from "@/lib/shortcuts";
import { cn } from "@/lib/utils";
import { useSettingsStore } from "@/store/useSettingsStore";

interface ScriptLineProps {
  element: ScriptElement;
  index: number;
  onChange: (content: string) => void;
  onTypeChange: (type: ScriptElement["type"]) => void;
  onEnter: (newElementId: string) => void;
  onBackspace: () => void;
  onAddElement: (afterId: string, type: ScriptElement["type"]) => string;
  onFocus?: () => void;
  autoFocus?: boolean;
}

const TYPE_STYLES: Record<ScriptElement["type"], string> = {
  "scene-heading": "uppercase font-bold tracking-wide script-scene-heading",
  action: "script-action",
  character: "uppercase text-center max-w-[40%] mx-auto font-medium script-character",
  dialogue: "script-dialogue max-w-[65%] mx-auto",
  parenthetical: "script-parenthetical max-w-[50%] mx-auto italic",
  transition: "uppercase text-right font-medium script-transition",
};

export function ScriptLine({
  element,
  index,
  onChange,
  onTypeChange,
  onEnter,
  onBackspace,
  onAddElement,
  onFocus,
  autoFocus,
}: ScriptLineProps) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const editorFontSize = useSettingsStore((s) => s.editorFontSize);

  useEffect(() => {
    if (autoFocus && ref.current) {
      ref.current.focus();
      const len = ref.current.value.length;
      ref.current.setSelectionRange(len, len);
    }
  }, [autoFocus]);

  const resize = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, []);

  useEffect(() => {
    resize();
  }, [element.content, resize]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const shortcutType = getTypeFromKeyboardEvent(e.nativeEvent);
    if (shortcutType) {
      e.preventDefault();
      onTypeChange(shortcutType);
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      onTypeChange(getNextElementType(element.type));
      return;
    }

    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      const nextType = getNextTypeOnEnter(element.type);
      const newId = onAddElement(element.id, nextType);
      onEnter(newId);
      return;
    }

    if (
      e.key === "Backspace" &&
      element.content === "" &&
      index > 0
    ) {
      e.preventDefault();
      onBackspace();
    }
  };

  return (
    <div className="group relative flex items-start gap-2 py-0.5">
      <span
        className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-fg-subtle w-24 shrink-0 pt-1.5 text-right select-none"
        title="⌘1–6 to set format, Tab to cycle"
      >
        {ELEMENT_LABELS[element.type]}
      </span>
      <textarea
        ref={ref}
        value={element.content}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={onFocus}
        rows={1}
        placeholder={getPlaceholder(element.type)}
        className={cn(
          "flex-1 bg-transparent resize-none overflow-hidden outline-none leading-relaxed font-mono placeholder:text-fg-subtle/50",
          editorFontSize === "sm" && "text-[13px]",
          editorFontSize === "md" && "text-[15px]",
          editorFontSize === "lg" && "text-[17px]",
          TYPE_STYLES[element.type]
        )}
        spellCheck={element.type === "action" || element.type === "dialogue"}
      />
    </div>
  );
}

function getPlaceholder(type: ScriptElement["type"]): string {
  switch (type) {
    case "scene-heading":
      return "INT. LOCATION - DAY";
    case "action":
      return "Describe the action...";
    case "character":
      return "CHARACTER NAME";
    case "dialogue":
      return "Dialogue...";
    case "parenthetical":
      return "(emotion or direction)";
    case "transition":
      return "CUT TO:";
    default:
      return "";
  }
}
