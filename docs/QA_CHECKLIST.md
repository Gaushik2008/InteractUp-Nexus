# QA Checklist

Done = checked in a real browser, not just built. Nothing below has been browser-tested yet; only `tsc` + `vite build` pass.

## Content
- [ ] Every CONTENT_INVENTORY row has a destination and status
- [ ] No invented statistics, testimonials, partners or events
- [ ] Unverified claims (members, chapters, committee benefits) labelled
- [ ] Dated announcements shown as archive

## Links
- [ ] Each external link opened and confirmed (WhatsApp x2, LinkedIn, Instagram, 2 Google Forms)
- [ ] No hackathon-only WhatsApp link on public pages

## Functionality
- [ ] Immersion estimator: 20 students / 2 days = ₹1,20,000
- [ ] Immersion form opens WhatsApp with encoded text
- [ ] Booth: mic permission, timer, waveform, scorecard; denied-permission and unsupported-browser messages
- [ ] Circle finder: all paths return 3 results

## Security
- [ ] No passwords, admin controls or member data in bundle (`grep` dist)
- [ ] Portal clearly marked not connected

## Responsive & accessibility
- [ ] 360, 768, 1280 px widths
- [ ] Keyboard-only walkthrough; skip link; menu toggle
- [ ] Contrast checked with a tool; reduced-motion respected
- [ ] Lighthouse performance / accessibility

## Submission (from project lead, verify on Unstop dashboard)
- [ ] Live URL · repo · walkthrough video · documentation · tools and AI disclosure · Word document · Drive folder
- [ ] Round 1 deadline confirmed (previously 19 Dec 2026, 11:59 PM IST)
