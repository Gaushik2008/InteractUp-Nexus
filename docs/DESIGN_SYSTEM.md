# Design System

Tokens live in one place: `@theme` in `src/index.css`. Do not redefine colours, fonts or radii in components.

## Direction
Dark "midnight" base with a violet → rose → amber gradient and a mint accent for interactive/semantic highlights. Large, confident display type; generous spacing; glass-like cards. Premium but readable, built for four audiences.

## Tokens
| Token | Value | Use |
|---|---|---|
| `ink` / `ink-2` | #07070d / #0c0c16 | page / alternate band |
| `surface` / `surface-2` | #12121f / #191929 | cards / elevated tools |
| `fg` / `muted` / `faint` | #f3f2fa / #a9a7c0 / #8583a8 | text tiers |
| `violet` `rose` `mint` `amber` | #8b6cff #ff5d8f #3df0c4 #ffc857 | brand, accent, success/active, caution |
| `line` / `line-2` | white 9% / 16% | borders |
| radius | card 18px, panel 26px, pills full | |
| fonts | Sora (display), Inter (body), system fallbacks | no external font request |

## Type scale
H1 `text-4xl→6xl` extrabold · H2 `text-3xl→5xl` bold · card title `text-lg/xl` semibold · body 16px/1.65 · small/legal `text-xs`.

## Spacing and layout
Section padding `py-20/24`; container 1180px, 24px gutters; grids 1 → 2 → 3 columns at 640 / 1024px. Desktop nav from 1280px; drawer below.

## Accessibility rules
Skip link; visible mint focus ring; `aria-current` via NavLink; tablist with arrow keys; `aria-pressed` filters; `aria-live` for results; native `details` and `dialog`; reduced-motion disables animation; colour is never the only signal. Muted text on ink is ≥ 7:1; `faint` ≥ 4.5:1 (spot-checked, not machine-audited).

## Motion
Subtle: equaliser bars, card lift, fade-in on tab change. All disabled by `prefers-reduced-motion`.
