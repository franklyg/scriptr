# Scriptr

Professional script writing SaaS for film screenplays and stage plays.

## Features

- **Industry-standard auto-formatting** — Scene headings, action, character, dialogue, parentheticals, and transitions
- **Projects** — Create and manage multiple scripts (film or play)
- **Chapters** — Organize your script into acts, scenes, or custom chapters
- **Notes & Ideas** — Chapter-specific notes for brainstorming
- **Chapter View** — Focus on one chapter with a side panel for notes
- **Full Script View** — Read the entire script with notes grouped above each chapter's script
- **Auto-save** — All work persists locally in your browser

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editor Shortcuts

### Set format (current line)

| Shortcut | Format |
|----------|--------|
| `⌘1` / `Ctrl+1` | Scene Heading |
| `⌘2` / `Ctrl+2` | Action |
| `⌘3` / `Ctrl+3` | Character |
| `⌘4` / `Ctrl+4` | Dialogue |
| `⌘5` / `Ctrl+5` | Parenthetical |
| `⌘6` / `Ctrl+6` | Transition (Cut) |

### Navigation

| Key | Action |
|-----|--------|
| `Enter` | New line (auto-advances format type) |
| `Tab` | Cycle element type |
| `Shift+Enter` | Line break within element |
| `Backspace` (empty line) | Merge with previous line |

## Tech Stack

- Next.js 16 + React 19
- TypeScript
- Tailwind CSS
- Zustand (state management)
- LocalStorage (persistence)
