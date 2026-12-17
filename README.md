# InteractUp Nexus — Website Reimagination (Round 1)

A reimagined, responsive website for InteractUp, built for the InteractUp Nexus National Hackathon. **Concept build, not the official site.**

## Run
```
npm ci
npm run dev        # local
npm run build      # production build in dist/
```
Deploys as a static SPA (vercel.json rewrites all routes to index.html).

## Stack
React 18, TypeScript, Vite 5, Tailwind CSS 3, react-router 6. No backend. No third-party runtime services except Google Fonts.

## Structure
`src/pages` routes · `src/components` shared UI · `src/layout` shell · `src/data` typed official content and links · `docs/` inventory, design system, architecture, QA · `tests/e2e.py` Playwright suite.

## Honesty notes
- Content comes from interactup.in. Statistics are the organisation's claims.
- Interactive tools (/booth, /streak, /linkedin-builder, /circle-match) are browser-only prototypes with placeholder logic where the original was unavailable; each page says so.
- Member portal and admin console are not recreated (documented as restricted). No credentials or private data are in this repo.
- Pending data is listed in docs/CONTENT_INVENTORY.md.
