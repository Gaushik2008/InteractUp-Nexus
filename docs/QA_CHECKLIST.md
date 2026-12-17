# QA checklist
- [ ] Every row in CONTENT_INVENTORY.md has status implemented/tested
- [ ] No Stub pages remain
- [ ] All external links open and are verified (WhatsApp, LinkedIn, Instagram, 2 forms)
- [ ] Lighthouse a11y ≥ 90; keyboard nav; focus visible; reduced motion
- [ ] Responsive at 375, 768, 1280
- [ ] No secrets/admin UI/personal data in bundle
- [ ] Financial/long-term claims flagged as organisation claims
- [ ] Statistics labelled as claims; historical items dated
- [ ] Deployed URL works with deep links; `npm run build` clean
- [ ] Submission: live URL, repo, walkthrough video, docs, tools/AI disclosure, Word doc, Drive folder; re-check deadline on Unstop

## Automated test run (tests/e2e.py, Playwright + Chromium)
Run: `npm run build && npx vite preview --port 4173` then `python3 tests/e2e.py` (needs `pip install playwright` + `playwright install chromium`).
Result at commit time: **222/222 checks passed**.
Covers: all 19 routes at 375px and 1280px (one h1, page title, no horizontal overflow, external links use target=_blank + noopener, tap targets >= 40px, no console errors); scroll-to-top on navigation; initiatives filter (13/3); 6 live projects; 7 college benefits; FAQ accordion; immersion estimator (20x2=₹1,20,000, 4 days, 40 students) and WhatsApp proposal URL; circle quiz flow; streak win/lose/reset; LinkedIn generator; gallery filter; volunteer dialog and encoded link; booth with fake microphone (timer, filler count, diagnostic); mobile menu; skip link.
**Not covered:** real phones/Safari/Firefox, real speech recognition, screen-reader testing, automated contrast/axe audit, click-through of live external URLs (sandbox cannot reach them), Google Fonts (blocked in sandbox; system fallbacks render).

## Responsive matrix (tests/responsive.py)
11 viewports: mobile 360/375/414, tablet 768/820/1024-landscape, laptop 1280/1366, desktop 1440/1920, ultra-wide 2560 x 20 routes: no horizontal overflow, no clipped content, header tap targets >= 40px, text >= 12px, stable header height; left side-peek panel flush left, full height, <= 90% width. Result: 1133/1133. e2e: 255/255.
