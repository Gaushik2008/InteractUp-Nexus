# File Ownership

Three Claude accounts. Branch per owner, merged into `integration` by pull request; `main` only from `integration` after QA.

| Owner | Branch | Files |
|---|---|---|
| A — Foundation (this account) | `integration` | `src/index.css`, `src/components/**`, `src/App.tsx`, `src/content/site.ts`, `docs/**`, config files |
| B — Audience pages | `feat/audience-pages` | `src/pages/Home.tsx`, `Students.tsx`, `Partners.tsx`, `Community.tsx`, `Programmes.tsx` |
| C — Institutions & interactive tools | `feat/tools-institutions` | `src/pages/Colleges.tsx`, `Booth.tsx`, `CircleFinder.tsx`, new tool pages (streak simulator, LinkedIn builder, FAQ) |

Rules: do not edit another owner's files; request shared-file changes from A. New content goes in `site.ts` via A. Do not redefine tokens. Every PR updates the status column in CONTENT_INVENTORY.md.

Note: the other two accounts have not yet been confirmed to exist in this repo; this split is a proposal to be agreed.
