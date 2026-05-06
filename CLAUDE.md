# AdHype Command Center — CLAUDE.md

Project guide for Claude Code. Read this before making any changes.

---

## What This Is

A single-user PWA for a performance marketer managing ~8 team members across 5-6 brands.
No backend. No auth. No database. All data lives in localStorage.
Deployed to Vercel as a static Vite build.

---

## Dev Commands

```bash
npm run dev          # Start dev server (localhost:5173)
npm run build        # Production build → dist/
npm run preview      # Preview production build locally
npm run type-check   # Run tsc --noEmit
```

---

## Tech Stack

| Layer      | Choice                        | Notes                              |
|------------|-------------------------------|------------------------------------|
| Framework  | React 18 + Vite 5             | No Next.js, no SSR                 |
| Language   | TypeScript 5                  | Strict mode                        |
| Styling    | Tailwind CSS v3               | Dark theme via config, no JIT purge issues |
| Fonts      | IBM Plex Mono + IBM Plex Sans | Loaded via Google Fonts in index.html |
| Persistence| localStorage only             | 3 keys: adhype_members, adhype_brands, adhype_tasks |
| PWA        | manifest.json + sw.js         | Offline caching, home screen install |
| Deploy     | Vercel (free tier)            | `vercel.json` for SPA routing       |

---

## Project Structure

```
src/
  components/
    ui/             # Reusable primitives
      Input.tsx
      Select.tsx
      TextArea.tsx
      Chip.tsx
      Modal.tsx
      Toast.tsx
      StatCard.tsx
      WorkloadBar.tsx
      EmptyState.tsx
      PriorityDot.tsx
    layout/
      BottomNav.tsx
      PageHeader.tsx
    forms/
      TaskForm.tsx
      MemberForm.tsx
      BrandForm.tsx
    views/
      Dashboard.tsx
      TasksView.tsx
      TeamView.tsx
      BrandsView.tsx
    tasks/
      TaskRow.tsx
      TaskCard.tsx
      KanbanBoard.tsx
  hooks/
    usePersistedState.ts  # localStorage-backed useState
  lib/
    constants.ts          # theme tokens, statuses, priorities, roles, avatars, brand colors
    utils.ts              # date formatting, overdue checks, ID generation, workload calc
    storage.ts            # typed localStorage get/set wrappers
  App.tsx                 # Tab router, global state, modal orchestration
  main.tsx                # React root, service worker registration
index.html                # Google Fonts, meta tags, PWA meta
public/
  manifest.json
  sw.js
  icons/                  # PWA icons (192, 512)
tailwind.config.js
vite.config.ts
tsconfig.json
vercel.json
```

---

## Data Model

```typescript
interface Member {
  id: string;           // crypto.randomUUID()
  name: string;
  role: string;         // from ROLES constant
  avatar: string;       // emoji
  active: boolean;
  createdAt: string;    // ISO
}

interface Brand {
  id: string;
  name: string;
  color: string;        // hex from BRAND_COLORS
  active: boolean;
  createdAt: string;
}

interface Task {
  id: string;
  title: string;
  description: string;
  assigneeId: string;
  brandId: string;
  status: 'todo' | 'in_progress' | 'review' | 'done';
  priority: 'urgent' | 'high' | 'medium' | 'low';
  deadline: string;     // ISO date string or ''
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
  archived: boolean;
  activityLog: Array<{ action: string; timestamp: string }>;
}
```

---

## localStorage Keys

| Key              | Type       |
|------------------|------------|
| adhype_members   | Member[]   |
| adhype_brands    | Brand[]    |
| adhype_tasks     | Task[]     |

---

## Color Palette (Do Not Deviate)

| Token           | Value     |
|-----------------|-----------|
| Background      | #0C0C0C   |
| Surface/Cards   | #141414   |
| Border          | rgba(255,255,255,0.06) |
| Text Primary    | #E8E8E8   |
| Text Muted      | #888888   |
| Text Dim        | #555555   |
| Accent (red)    | #C03030   |
| Accent hover    | #D44040   |
| Status: Overdue | #C03030   |
| Status: Amber   | #D4943A   |
| Status: Blue    | #4A8FD4   |
| Status: Green   | #3DA66E   |
| Status: Gray    | #888888   |

NEVER use generic blue/purple. No Bootstrap. No default Tailwind blue.

---

## Font Rules

- `font-mono` (IBM Plex Mono): page headers, stat labels, chips, nav labels, monospace data
- `font-sans` (IBM Plex Sans): body text, descriptions, form labels, task titles

---

## Critical Behaviors

1. **Overdue**: `deadline < today && status !== 'done'`
2. **completedAt**: set to `new Date().toISOString()` when status changes TO 'done', null otherwise
3. **activityLog**: append entry on status change or assignee change
4. **Workload bar**: `taskCount / 8`, green < 45%, amber 45–75%, red > 75%
5. **Toast**: 2200ms auto-dismiss, bottom-center above nav bar
6. **Brand filter on dashboard**: clicking a brand chip navigates to Tasks tab with that brand pre-filtered

---

## Mobile-First Rules

- Touch targets: minimum 44px height/width
- Bottom nav: fixed, backdrop-blur, safe area padding via `env(safe-area-inset-bottom)`
- Kanban columns: min-width 200px, horizontal scroll on mobile
- Viewport: `width=device-width, initial-scale=1, viewport-fit=cover`
- Text: min 10px for labels, 12px for body

---

## Do Not

- Use Next.js, SSR, server components
- Use any database or API calls
- Use authentication
- Use Inter, Roboto, Arial, or system fonts for display
- Use generic blue/purple color schemes
- Add dashes "–" in UI copy or placeholder text
- Over-engineer: no SaaS features, no multi-user, no analytics
- Add unnecessary error handling for impossible scenarios

---

## Commit Convention

```
feat: add TaskForm with activity log
fix: overdue detection edge case on deadline day
style: align kanban column min-width on mobile
```
