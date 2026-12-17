# QA Checklist

Result key: ✅ done in this session · ⬜ not yet done.

## Automated / scripted (headless Chrome, 1360×900 and 390×800)
- ✅ `tsc --noEmit` clean; `vite build` succeeds, routes code-split
- ✅ All 11 routes render with the expected `h1`
- ✅ No horizontal overflow on any route at 390px (after fixing off-canvas nav)
- ✅ No console or page errors on any route
- ✅ Streak: wins level up, loss pauses streak and keeps rank
- ✅ Circle quiz returns a shortlist; LinkedIn generator produces a post
- ✅ Immersion estimator: 20 students × 2 days = ₹1,20,000 (matches the published example)
- ✅ Booth typed-text scoring path returns a scorecard

## Still to do
- ⬜ Real microphone + live transcription on a physical device (Chrome/Edge); Safari/Firefox fallback message
- ⬜ Manually open every external link (WhatsApp ×2, LinkedIn, Instagram, both Google Forms); the workspace network blocks them
- ⬜ Keyboard-only pass and screen-reader pass (NVDA/VoiceOver); automated axe/Lighthouse run
- ⬜ Lighthouse performance on the deployed build; add OG image and per-route titles
- ⬜ Collaboration dialog, copy-to-clipboard and WhatsApp handoffs on mobile
- ⬜ Compare against the live official site in a real browser to close the "Open gaps" in IMPLEMENTATION_STATUS.md
- ⬜ Walkthrough video, Word submission document, Drive folder; confirm Round 1 deadline on the Unstop dashboard
