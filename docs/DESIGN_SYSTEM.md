# Design system (owned by Lead; single source: tailwind.config.js + src/index.css)
- Palette: ink 950–700 (backgrounds), brand 400–600 (primary), accent 400/500 (highlights), mint 400 (success). Dark theme default; contrast must meet WCAG AA.
- Type: Plus Jakarta Sans (display), Inter (body). Scale: Tailwind defaults; h1 4xl/5xl–6xl.
- Spacing: 4px base via Tailwind; sections use `.section`; width `.container-page` (max 72rem).
- Components classes: `.btn-primary`, `.btn-ghost`, `.card`, `.eyebrow`.
- Motion: subtle; honours prefers-reduced-motion (global rule).
- Rules: no hex colours in components; no new fonts; focus ring global.
