# Design System

Single source of truth: tokens in `src/index.css` (`@theme`). Do not redefine colours, fonts or radii elsewhere.

## Direction
Editorial and warm, not a SaaS template: serif display type, ink and paper surfaces, a saffron accent. Dark "ink" sections alternate with light "paper" sections for rhythm.

## Tokens
| Token | Value | Use |
|---|---|---|
| ink | #10131A | Dark surfaces, body text |
| ink-soft | #1C212C | Raised dark surfaces |
| paper | #F7F4EE | Page background |
| saffron | #F2A31B | Primary action, accents on dark |
| saffron-deep | #B87300 | Accent text on light |
| teal | #0F8B8D | Secondary accent, focus ring |
| vermilion | #E4572E | Warnings, stop actions |
| muted | #5B6270 | Secondary text on paper |

Type: display `font-display` (Iowan Old Style / Palatino / Georgia), body `font-sans` (system). No webfonts, for speed. Scale: hero 5xl→7xl, h2 3xl→5xl, body base/lg. Spacing: sections `py-16 md:py-24`, container `max-w-6xl px-5`. Radius: `--radius-card` 1.25rem; buttons pill. Elevation: `--shadow-lift` on hover only.

## Rules
- Dark text on saffron only (never white on saffron).
- Every interactive element has a visible focus ring (global `:focus-visible`).
- Motion: one entrance (`.rise`) and hover lifts; all disabled under `prefers-reduced-motion`.
- Unverified or prototype material is always labelled with `<Notice>`.
- Contrast checks still to be run with a tool (see QA_CHECKLIST).
