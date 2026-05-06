# AdHype Command Center — UI/UX Workflow & Skills

Reference document for design decisions, component patterns, and UX behaviors.

---

## Design Philosophy

This is a **personal command center**, not a SaaS product.
- Dense information display, not airy marketing layouts
- Everything reachable in ≤2 taps
- Dark red + charcoal: conveys authority and focus, not playfulness
- Mono font for data/labels: signals precision and agency context

---

## Layout System

### Overall Structure
```
┌─────────────────────────────┐
│  Page Header                │  sticky top, 56px
│─────────────────────────────│
│                             │
│  Scrollable Content Area    │  flex-1, overflow-y-auto
│  (padding-bottom for nav)   │
│                             │
│─────────────────────────────│
│  Bottom Navigation Bar      │  fixed bottom, 60px + safe area
└─────────────────────────────┘
```

### Bottom Nav Spec
- 4 tabs: Dashboard | Tasks | Team | Brands
- Centered FAB (floating "+" button) overlaid between Tasks and Team tabs
- Background: rgba(20,20,20,0.92) with backdrop-blur-md
- Active tab: accent red icon + label
- Inactive: #555555
- Safe area: `padding-bottom: env(safe-area-inset-bottom)`
- Height: 60px + safe area inset

### FAB (Floating Action Button)
- Position: absolute center of nav bar, -translate-y-3 (pops above)
- Size: 48px × 48px, rounded-full
- Background: #C03030, hover: #D44040
- Icon: "+" 24px
- Opens context-sensitive modal (Task form by default)

---

## Component Patterns

### Cards
```
background: #141414
border: 1px solid rgba(255,255,255,0.06)
border-radius: 10px
padding: 12px 14px
```

Task cards get a left border 3px colored by priority:
- urgent: #C03030
- high: #D4943A
- medium: #4A8FD4
- low: #888888

### Chips
Small pill labels. Two variants:
1. **Status chip**: filled background at 15% opacity, colored text
2. **Brand chip**: colored dot + name, surface background

```
height: 24px
padding: 0 8px
border-radius: 6px
font: IBM Plex Mono, 11px
```

### Modals (Bottom Sheet)
- Slides up from bottom with spring animation
- Backdrop: rgba(0,0,0,0.7) blur-sm
- Sheet: background #141414, border-radius 16px top corners only
- Max-height: 92vh, overflow-y scroll
- Close handle: 36×4px pill at top center (#333)
- Closes on backdrop click or ESC

### Toast Notifications
- Position: fixed bottom, centered, above nav bar (bottom: 80px)
- Background: #1E1E1E, border 1px solid rgba(255,255,255,0.1)
- Text: IBM Plex Mono, 12px, #E8E8E8
- Auto-dismiss: 2200ms
- Slide up in, fade out

### Stat Cards
- 4-column grid on dashboard
- Each: number (IBM Plex Mono, 28px, colored), label (IBM Plex Mono, 10px, muted)
- Overdue: red, Due Today: amber, Active: blue, Done 7d: green

### Workload Bar
```
Container: full width, height 4px, rounded, background #2A2A2A
Fill: colored by percentage
  < 45%  → #3DA66E (green)
  45-75% → #D4943A (amber)
  > 75%  → #C03030 (red)
Label: "X tasks" right-aligned, IBM Plex Mono 10px, muted
```

### EmptyState
- Icon (large emoji or simple line icon)
- Title: IBM Plex Mono, muted
- Subtitle: IBM Plex Sans, dim
- CTA button (optional)

---

## View-by-View UX Map

### Dashboard
```
Header: "ADHYPE" (red) + "Command Center" + date
────────────────────────────────
[Overdue] [Due Today] [Active] [Done 7d]  ← 4 stat cards
────────────────────────────────
● OVERDUE (n)                              ← pulsing red dot
  [task card] ...
────────────────────────────────
DUE TODAY
  [task card] ...
────────────────────────────────
TEAM WORKLOAD
  [avatar] Name   [====     ] 3 tasks
  ...
────────────────────────────────
BRANDS
  [● BrandName (5)] [● BrandName (2)] ...  ← horizontal wrap
────────────────────────────────
IN PROGRESS
  [task card] ...
```

### Tasks View
```
[Search input                    ] [+NEW]
[Active] [All] [To Do] [In Progress] [Review] [Done]  ← status filter
[All Brands] [Brand1] [Brand2] ...  ← brand filter
[≡ List] [▦ Kanban]  [Date | Priority | Newest]  N tasks
────────────────────
List: vertical task rows
Kanban: 4 horizontal scrollable columns
```

### Team View
```
[+ ADD]
Active Members:
  [card] [card] [card] ...  ← 1 column, full width cards
Inactive:
  [collapsed section, tap to expand]
```

### Brands View
```
[+ ADD]
[card] [card] ...  ← 1 column, full width cards
```

---

## Kanban UX

Columns: To Do | In Progress | Review | Done
Each column:
- Header: status label + count badge
- Card stack: vertical scroll within column
- Drag-to-reorder: NOT implemented (tap to edit status instead)
- Container: horizontal scroll, snap to column
- Min column width: 200px
- Gap between columns: 12px
- Padding: 16px horizontal from screen edge

---

## Form UX

All forms are bottom-sheet modals.

Task Form fields (in order):
1. Title (required, text, large)
2. Brief/Notes (textarea, 3 rows)
3. Assign To (select from active members, "Unassigned" default)
4. Brand (select from active brands, "No Brand" default)
5. Priority (select: Urgent / High / Medium / Low)
6. Status (select: To Do / In Progress / Review / Done)
7. Deadline (date input, optional)
8. [Activity Log] (edit mode only, last 5 entries)
9. [CREATE / UPDATE] button — accent red, full width
10. [DELETE] button — text only, red, edit mode only

Member Form:
1. Name (text, required)
2. Role (select from ROLES list)
3. Avatar (emoji grid picker, 20 options)
4. Active toggle (edit mode only)
5. [ADD / UPDATE] + [DELETE]

Brand Form:
1. Name (text, required)
2. Color (10-swatch color picker)
3. Active toggle (edit mode only)
4. [ADD / UPDATE] + [DELETE]

---

## Interaction States

| State     | Visual                                      |
|-----------|---------------------------------------------|
| Hover     | Opacity 0.85 or slightly lighter background |
| Active    | Scale 0.97 transform                        |
| Focus     | 1px outline in accent red (not default blue)|
| Disabled  | opacity-40, cursor-not-allowed              |
| Loading   | No loading states needed (all sync/local)   |

---

## Priority Visual Map

| Priority | Color   | Hex     | Left border |
|----------|---------|---------|-------------|
| Urgent   | Red     | #C03030 | ✓           |
| High     | Amber   | #D4943A | ✓           |
| Medium   | Blue    | #4A8FD4 | ✓           |
| Low      | Gray    | #888888 | ✓           |

---

## Status Visual Map

| Status      | Color  | Hex     |
|-------------|--------|---------|
| todo        | Gray   | #888888 |
| in_progress | Amber  | #D4943A |
| review      | Blue   | #4A8FD4 |
| done        | Green  | #3DA66E |

---

## Responsive Breakpoints

This is mobile-first. The only breakpoint used:
- `sm:` (640px+) — wider cards, side-by-side stats

Mobile (375–430px) is the primary target.
Desktop works but is not the priority.

---

## Animation Tokens

| Element        | Animation                        | Duration |
|----------------|----------------------------------|----------|
| Modal open     | translateY(100%) → 0, ease-out   | 250ms    |
| Modal close    | translateY(0) → 100%, ease-in    | 200ms    |
| Toast appear   | translateY(20px) → 0, fade in    | 200ms    |
| Toast dismiss  | fade out                         | 150ms    |
| Overdue dot    | pulse (opacity 1 → 0.4 → 1)      | 1.5s ∞   |
| Tab switch     | instant (no slide)               | —        |

---

## Emoji Avatar Options (20 choices)

🧑 👤 🧑‍💻 👩‍💻 🧑‍🎨 👩‍🎨 🧑‍📊 🧑‍💼 👩‍💼 🧑‍🚀
🦊 🐺 🦁 🐯 🦋 🌟 ⚡ 🔥 💎 🎯

---

## Brand Color Palette (10 swatches)

| Name    | Hex     |
|---------|---------|
| Red     | #C03030 |
| Orange  | #C4621D |
| Amber   | #B8860B |
| Yellow  | #A89020 |
| Teal    | #2A8A7A |
| Green   | #2E7D52 |
| Blue    | #2A5FA8 |
| Indigo  | #4A3FA8 |
| Purple  | #7A3FA8 |
| Pink    | #A83F6A |

---

## Predefined Roles

1. Creative Strategist
2. Designer
3. Executive
4. Media Buyer
5. Copywriter
6. Account Manager
7. Other

---

## Accessibility Checklist

- [ ] All interactive elements ≥ 44px touch target
- [ ] Focus styles visible (accent red outline, not default blue)
- [ ] Color not the only indicator (always paired with text/icon)
- [ ] Modal traps focus when open
- [ ] Inputs have associated labels
- [ ] Empty states explain what to do

---

## Performance Rules

- No external API calls
- All data operations are synchronous
- No heavy libraries (no moment.js, no lodash)
- date-fns NOT used — use native Date APIs
- Images: only emoji, no image files except PWA icons
- Code splitting: not required at this scale
