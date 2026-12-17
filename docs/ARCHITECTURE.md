# Architecture

Stack: React 19, TypeScript, Vite, Tailwind CSS v4, React Router. Static SPA; no backend.

```
src/
  content/site.ts      verified content + links (only CONFIRMED / PARTIAL data)
  components/          ui.tsx (Button, Section, PageHero, Notice), Layout.tsx (Navbar, Footer)
  pages/               one file per route
  index.css            design tokens
```

## Routes
`/` home · `/students` · `/colleges` (immersion) · `/partners` · `/community` · `/programmes` · `/booth` · `/circle-finder` · `/announcements` · `/committee` · `/portal` · `*` 404. Pages are lazy-loaded.

## Audience mapping
Students & young professionals → `/students`; Colleges → `/colleges`; Companies/brands → `/partners`; Community/participants/founders → `/community`. Each has a card on the home page and a nav entry.

## Security model
- Public site is fully static and holds no secrets, credentials or personal data.
- Forms (immersion enquiry) store nothing; they build a WhatsApp deep link client-side.
- Booth audio and transcripts stay in the browser.
- Member portal and admin: NOT implemented. When built they require a real auth provider, server-enforced roles (member vs admin), and no admin UI in the public bundle. The original's client-side master password and JSON export must never be reproduced.
- No feature claims a live backend.

## Deployment
Static build (`npm run build` → `dist/`). `vercel.json` rewrites all paths to `index.html` for client routing. Not yet deployed.

## Branching
`main` is protected by convention: work lands via `integration`. See FILE_OWNERSHIP.md.
