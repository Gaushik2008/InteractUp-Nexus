# Design system — "The Running Order"

Concept: InteractUp is a stage. The site reads like a printed event programme, and its signature object is the 30-second stage clock (the Speaker Booth is the organisation's own signature feature).

## Rules we hold ourselves to (anti-template)
- No gradients on text, no glow, no blurred blobs, no glass cards, no rounded-everything.
- Hard edges, 1px rules, hard offset shadows on hover (no soft blur).
- One loud colour (signal red-orange) plus one highlighter (yellow-green) used sparingly; cream "paper" for tickets.
- Paper grain overlay so the page does not feel like a flat screen.
- Real content only; unverified claims are labelled.

## Tokens (tailwind.config.js is the single source of truth)
ink 950 #0e0d0b · brand (signal) 500 #ff4b1f · accent (highlighter) 400 #e6ff3d · paper #f1ebdd · slate scale remapped to warm creams.
Type: Archivo (condensed, uppercase, 800) for h1/h2 · Instrument Sans for body · JetBrains Mono for labels, eyebrows, buttons.

## Components (src/index.css)
`.btn-primary` `.btn-ghost` `.tab` `.card` `.eyebrow` (+ `.eyebrow-n` for auto-numbered homepage sections) `.mark` (highlighter) `.cond` (poster type) `.marquee` `.swap` (filter transitions).
Signature pieces: Stage clock (Home), running-order list, admit-one tickets, outline wordmark footer.

## Motion
Single easing `cubic-bezier(.22,1,.36,1)`; 0.3–1s; staggered filter swaps; all disabled under prefers-reduced-motion (the clock stops ticking too).

## Accessibility
Focus ring 2px highlighter; 44px minimum targets; skip link; clock is aria-hidden with a labelled link; marquee has a screen-reader list. Contrast still to be machine-checked.
