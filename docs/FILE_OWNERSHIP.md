# File ownership (three agents)
- Lead: tailwind.config.js, index.css, layout/*, components/*, App.tsx, data/links.ts, docs/*, deployment.
- Agent B (institutions): pages for /colleges, /immersion, /faq, /contact; data/colleges.ts, data/immersion.ts.
- Agent C (community & tools): /community, /booth, /gallery, /streak, /circle-match, /announcements, /committee, /startup, /mind-nutrients; data files for these.
- Students page + Home: Lead.
Rules: branch `feat/<agent>-<topic>` → PR into `integration` → Lead merges to `main` after QA. No direct pushes to main. No edits to files you don't own without a PR note.
