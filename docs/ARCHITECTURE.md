# Architecture

## Stack
React 19, TypeScript (strict), Vite, Tailwind CSS v4, React Router (HashRouter for static hosting). No runtime backend. No third-party scripts, analytics or font requests.

## Layout
```
src/
  main.tsx, App.tsx          app shell, lazy routes
  components/Layout.tsx      header, footer, scroll/anchor handling
  components/ui.tsx          Button, Section, Head, Card, Badge, Callout, Tabs, Faq, Field
  data/content.ts            typed public content + statuses
  lib/links.ts               every external URL, waLink() helper
  pages/*.tsx                one file per route
docs/                        inventory, design system, contracts, QA
```
Routes: `/`, `/programs`, `/partners`, `/immersion`, `/booth`, `/arena`, `/updates`, `/committee`, `/launchpad`, `/contact`, `/member`. Each non-home route is code-split.

## Data and privacy
All forms hand off to WhatsApp with a prefilled message (as the original does for immersion). The site stores nothing and sends nothing to a server. Speaker Booth audio is analysed in-browser and never uploaded.

## Member and admin features (not built, by design)
The original site exposes member and admin modules in public markup. A production version must instead:
1. Use a managed auth provider or server sessions; passwords hashed server-side, never in client code.
2. Enforce roles (`member`, `committee`, `admin`) in API/row-level policies, never in the UI alone.
3. Keep admin routes on a separate, authenticated surface with MFA and audit logging.
4. Store personal logs, ratings and warnings server-side with least-privilege access; ratings stay confidential at the query layer.
5. Never ship secrets or master passcodes in the bundle.
Until then `/member` is an explainer and claims no live connection.

## Deployment
`.github/workflows/pages.yml` builds and deploys to GitHub Pages from `main` once the integration branch is merged and Pages is enabled in repo settings.
