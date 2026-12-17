# Component Contracts

Shared components live in `src/components/ui.tsx`. Changing a signature requires the owner of that file.

- `Button({ children, to?, href?, variant?: 'primary'|'dark'|'ghost', className? })` — `to` = internal route, `href` = external (auto `target=_blank rel=noopener noreferrer`).
- `Section({ id?, eyebrow?, title?, intro?, dark?, children })` — full-width band with max-w-6xl container.
- `PageHero({ eyebrow, title, intro, children? })` — dark page header; children are CTA buttons. Renders the page's single `<h1>`.
- `Notice({ tone?: 'info'|'warn', children })` — `role="note"`; required wherever content is prototype, unverified or pending.
- `Layout` — Navbar (skip link, keyboard-accessible mobile menu with `aria-expanded`), `<main id="main">`, Footer.

Content contract: pages import from `src/content/site.ts`; no hard-coded links or statistics inside pages except the immersion estimator rates, which come from `IMMERSION`.

Page contract: one `<h1>` via `PageHero`; sections use `Section`; any pending content uses `Notice`.
