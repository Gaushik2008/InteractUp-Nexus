# File Ownership

The brief calls for three Claude accounts. `CONTENT_INVENTORY.md` was committed to `main` by another session before the React app was scaffolded; everything else was written in one session, so the split below is a **proposed** ownership map for the other two accounts. It has not been agreed or exercised.

| Zone | Files | Proposed owner |
|---|---|---|
| Foundation (shared, change only via PR to `integration`) | `src/index.css`, `src/components/*`, `src/lib/*`, `src/data/content.ts`, `docs/DESIGN_SYSTEM.md`, `docs/COMPONENT_CONTRACTS.md`, `vite.config.ts`, `package.json` | Account A (lead / integration) |
| Audience & growth pages | `Home`, `Programs`, `Partners`, `Immersion`, `Contact` | Account B |
| Interactive tools & governance | `Booth`, `Arena`, `Updates`, `Committee`, `Launchpad`, `Member`, `docs/ARCHITECTURE.md` | Account C |
| Audit & QA | `docs/CONTENT_INVENTORY.md` (Phase-1, pre-existing), `docs/IMPLEMENTATION_STATUS.md`, `docs/OFFICIAL_CONTENT.md`, `docs/QA_CHECKLIST.md` | Account A, with B/C updating their own rows |

## Branching
`main` is protected by convention: nothing is pushed directly. Work lands on `integration` via short-lived `feat/<owner>-<topic>` branches; `integration` merges to `main` after QA_CHECKLIST passes.

## Rules
- Never redefine tokens or shared components in a page. Propose the change to the Foundation owner.
- Content changes update `content.ts` and the inventory row in the same commit.
