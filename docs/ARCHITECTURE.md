# Architecture
React 18 + TypeScript + Vite + Tailwind 3 + react-router. Static SPA deployable on Vercel (add SPA rewrite).
- `src/layout` shell (header, footer, skip link). `src/pages` routes. `src/components` shared UI. `src/data` typed content (single source for copy and links).
Routes: / · /students · /colleges · /partners · /community · /initiatives · /immersion (planned: /booth, /gallery, /streak, /circle-match, /announcements, /committee, /startup, /mind-nutrients, /faq, /contact).
Security: public site holds no credentials. Member area needs a real auth provider and server-side roles; admin is a separate role-protected app. No backend is connected yet — any interactive tool must be labelled "prototype / runs in your browser".
