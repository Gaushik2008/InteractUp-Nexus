# InteractUp Nexus — Content Inventory (Phase 1 audit)

Sources: interactup.in (homepage, fetched 2026-12-17 from a stored copy), interactup.in/immersion.html.
Not yet audited: interactup.in/booth (interactive, covered by homepage section), Unstop page (JS-rendered, no text retrievable by fetch — requirements must be pasted/confirmed manually).
Status values: mapped / implemented / tested. Everything below is currently **mapped** only.

## Accuracy notes
- All figures (6,000+ members, 45+ campuses) are organisation claims. Conflict: announcement "crosses 5,000 members" (May 2026) vs hero "6,000+" — keep announcement as dated archive.
- Announcements are dated May 2026 → show as archive, not active.
- Immersion price "from ₹3,000/student/day" is an organisation claim; estimator example 20 students x 2 days = ₹1,20,000.
- Team Login, Master Admin, Firebase-backed features: document only; rebuild member features behind real auth; admin never on public pages. Prototype features must be labelled as such.

## Homepage sections
| # | Original section | Information / features | New destination | Preserve | Links to verify | Status |
|---|---|---|---|---|---|---|
| 1 | Nav | Home Lounge, Immersion, Speak Booth, Event Gallery, Streak Arena, Circle Matches, Announcements, National Core Committee, Startup Launch, Mind Nutrients, Impact & Brand; theme toggle (Midnight Neon); Team Login | Global header/mega-menu | all destinations, theme toggle | — | mapped |
| 2 | Hero | Tagline "You don't have to be great to start..."; free global speaking & leadership community; audiences; CTAs Find Your Circle, WhatsApp, LinkedIn; badges For Students/Colleges/Live Projects | / (Home hero) | tagline, 3 audience paths, 3 CTAs | WhatsApp community, LinkedIn | mapped |
| 3 | Make friends / Active competitions | "Do you want to make friends?", Active Competitions modal (admin-published list), Our Impact | /events + /impact | competitions list (data-driven) | registration URLs per event | mapped |
| 4 | Work Promise (Development & Happiness) | Students / Working Professionals / Startups & Builders pathways | /pathways | all three descriptions | — | mapped |
| 5 | Stats strip | 6,000+ members, 45+ chapters, Live Projects, National competitions, Internships & freelancing, Global meets, Startup Lab, AI & Career | Home stats (labelled "claimed") | all 8 | — | mapped |
| 6 | Live Projects | Mystery Audit feature; cities Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata, Tier-2/3; 6 categories: Mystery Audit, Fixed Asset Audit, Stock Audit, Pan-India Market & Youth Research, Campus Activation & Youth Awareness, Corporate Collaborations & Competitions; CTAs Explore collaborations, Meet National Committees | /projects | 6 category cards + preview, past vs pan-India labels | — | mapped |
| 7 | 13 Ecosystems (filter: All, Soft Skills & Stage, Hard Skills & Careers, Execution & Startups, Wellness & Global) | Core Student Community; InteractUp Professionals; Fluency & Weekend Sessions; Mind Nutrients; Live Projects; InspireTalk; Theatre Group; LinkedIn Personal Branding; Blueprint Syndicate; Start-Up Group; Connect Circle; InteractUp Social; InteractUp International | /initiatives (+ detail per item) | all 13, filter tabs | — | mapped |
| 8 | College Partnerships | Launch chapter CTA; 7 benefits: Campus Competitions, R&D Integration, Campus Live Projects, Campus Internships, International Delegation Exposure, Campus Immersion Programs, Other evolving benefits; CTAs Open College Collab, Brand & Audit Partnerships, Request Partner Chapter Details | /colleges | 7 benefits carousel→grid | WhatsApp contact | mapped |
| 9 | FAQ | 4 Qs: practise free online; global join; stage fear; university/company partnering (+ Connect LinkedIn, Instagram) | /faq | full Q&A text | instagram.com/interactup | mapped |
| 10 | Immersion teaser | New Delhi Edition card → immersion page | /immersion | link | — | mapped |
| 11 | 30-Second Speaker Booth | Random topic, 30s timer, waveform, live transcription, scorecard (fluency, relevance, WPM, filler words), captured speech, share on WhatsApp, try again | /booth | full flow; browser-only analysis (Web Speech API), say so | WhatsApp share group link | mapped |
| 12 | Live Experience Gallery | Filters: All, Leader Talks, Debates & Battles, Reels & Clips, Workshops & Meetups; modal (title, description) | /gallery | filters, modal; media must come from original (none invented) | — | mapped |
| 13 | Certificate Streak System | Rules: pauses on loss, resume journey, LinkedIn verification ID; badge; simulator (Win/Lose/Reset, level, streak, feed) | /streak | simulator, rules | badge image | mapped |
| 14 | LinkedIn Portfolio Builder | 5 accomplishment presets, 1-sentence input, generated post, copy | /tools/linkedin-builder | all presets, copy | — | mapped |
| 15 | Find Your Perfect Circle quiz | Q1 profile (5), Q2 priority (5), Q3 commitment (3); result match; "peers online" block | /circle-match | all options; do NOT fake live peers | WhatsApp | mapped |
| 16 | Announcements & Newsletters | Mrs. Shukla fluency slots (cap 4), Bangalore Connect Circle meetup, 5,000 members milestone | /announcements (archive, dated May 2026) | 3 items | portal, WhatsApp | mapped |
| 17 | National Core Committee | Directory by tenure, 3D orbital view, "Tenure rosters under curation", Meet the Team, @interactup link | /committee | tenure tabs, cards | — | mapped |
| 18 | Core Committee Benefits / Career Vault (public) | 7 privileges: Offer Letter, Certificate of Tenure, LOR, Alum Guild, Board Share & 20-Year Endowment, Community Fund, More privileges; Volunteer CTA (WhatsApp prefilled message) | /committee/benefits | all 7 (claims, state as policy by org) | wa.me/918383848516 | mapped |
| 17b | Startup Launchpad | Check-in guidelines; MVP testing, co-founder matchmaking, venture pitching; Pitch deck form | /startup | all text | forms.gle/HYiU5XBBmQqhFTzx6 | mapped |
| 19 | Mind Nutrients | Groups of 6-7, 10-minute teach, 3 benefits, invite-only application | /mind-nutrients | all text | forms.gle/HPDf9FKAobU9k91t7 | mapped |
| 20 | Central Application Portal / Footer | Quick nav, WhatsApp contact, © 2026 | Footer + /contact | all links | wa.me/918383848516 | mapped |
| 21 | Impact & Brand report | "National Impact & Brand Legacy" modal; content not retrievable | /impact | placeholder until source content obtained | — | mapped (content gap) |
| 22 | Collaborate modal | 3 routes: College/Campus Chapter; Live Project & Field Audits; Branded Competition & Youth Awareness | /partner (3 tracks) | all 3 | WhatsApp | mapped |

## Member portal (authenticated; document only on public site)
Leaderboard + appreciation logs; claim tasks; peer ratings (confidential to admin); claimed tasks; accountability & demerits (private per member); logs bin; Career Vault (offer-letter request with lock rules); Accountability Policy (public-safe text: 5 principles, tier table 1–10→2x, 11–15→3x, 16–31→4x+, 32+ review). Rebuild behind real auth (Supabase/Auth.js); no shared team password.

## Master Admin (NOT public)
Points editor, demerits, appreciation awards, warnings, tenures & committee CRUD, tasks/claims, ratings feed, live competitions CRUD, Career Vault editor, passcode management, cloud sync/export. Original uses a shared team password and client-side Firebase — a security anti-pattern. New design: server-side RBAC, separate /admin app route, audit log, no client-held secrets.

## Immersion page (/immersion)
Hero: 2–7 days, 20+ students, New Delhi, from ₹3,000/student/day. Pedagogy 4 stages (Applied Simulation, Facilitated Debrief, 360° Observation, Faculty Insights). 12 competencies. Workshops: Personality & Leadership, AdMack, Business Pitch, Spotlight Arena & Creative Showdown. Assessment & InteractUp Credits (8 dimensions). Real Delhi Market Challenge (6 skills). Mind games (10, filters). Delhi sightseeing (+7 destinations). Evenings (music, open stage, finale). Post-immersion (International Youth Summit Dec, Winners' Arena). Itinerary tabs Day 1–7+. Cohort estimator (20 students, 2/4/7 days). 8 coverage items; 8 outcomes. Proposal form → WhatsApp (api.whatsapp.com/send?phone=918383848516). Gap: mind-game and destination names not in fetched text.

## Open gaps to resolve before "implemented"
Booth page direct audit; gallery media; committee rosters; Unstop rules (judging criteria, deadlines); Instagram/LinkedIn link checks; Impact report content; mind games/destinations list.

## Verification classification (added with scaffold)
Legend: CONFIRMED / PARTIALLY VERIFIED / PENDING / HISTORICAL / RESTRICTED. Implementation status is tracked separately.
| Item | Class | Implemented |
|---|---|---|
| Hero, tagline, audiences | CONFIRMED | Home (partial) |
| 13 initiatives (text) | CONFIRMED | /initiatives implemented |
| Initiative filter-tab membership | PARTIALLY VERIFIED | no |
| 6 live-project categories | CONFIRMED | /partners implemented |
| 7 college benefits | CONFIRMED | no (/colleges stub) |
| FAQ (4 Qs) | CONFIRMED | no |
| Speaker Booth flow | PARTIALLY VERIFIED (/booth page not read directly) | no |
| Gallery items + media | PENDING | no |
| Streak system: levels beyond "Newcomer" | PENDING | no |
| LinkedIn builder: generated post templates | PENDING | no |
| Circle quiz: recommendation mapping | PENDING | no |
| Announcements (3, May 2026) | HISTORICAL | no |
| Committee profiles & tenures | PENDING (rosters loaded dynamically) | no |
| Core Committee benefits (incl. 20-yr Board Share) | CONFIRMED text; financial claim UNVERIFIED — flag, never present as guaranteed | no |
| Startup Launchpad, Mind Nutrients | CONFIRMED | no |
| Member portal, leaderboard, tasks, ratings, logs, Career Vault | RESTRICTED | no (design only) |
| Master Admin console | RESTRICTED | never public |
| Immersion page | CONFIRMED (mind-game and destination names PENDING) | stub |
| Unstop requirements | Supplied by team lead (see OFFICIAL_CONTENT.md) | n/a |

## Implementation status (feat/lead-audience-pages)
| Item | Destination | Status |
|---|---|---|
| Work promise pathways (3) + stats (8, labelled claims) | /students | implemented (not yet tested on devices) |
| 7 college benefits, 3 collaboration tracks | /colleges | implemented |
| FAQ (4 Qs) + LinkedIn/Instagram | /faq | implemented |
| Startup Launchpad (3 items, pitch form) | /community | implemented |
| Mind Nutrients (intro, 3 benefits, application form) | /community | implemented |
| Announcements (3, dated May 2026, archive) | /community | implemented |
| 13 initiatives; 6 live-project categories | /initiatives, /partners | implemented |
| Immersion, Booth, Gallery, Streak, LinkedIn builder, Circle quiz, Committee, Career Vault info, Accountability Policy (public-safe), Impact report, Contact | various | mapped, NOT implemented |
Notes: external links not yet click-verified. Streak "Newcomer" is the only level text found.

### Immersion (feat/lead-immersion)
| Item | Status |
|---|---|
| Hero facts, 4-stage cycle, 12 competencies, 4 workshops, 8 assessment dimensions, market challenge (6 skills), evenings, post-immersion, coverage (8), outcomes (8) | implemented |
| Cohort estimator (verified 20 students x 2 days = ₹1,20,000, matches official) | implemented |
| Proposal form -> pre-filled WhatsApp (no data stored) | implemented |
| 10 mind games, +7 destinations, Day 1-7 itinerary tabs | PENDING (names/text not retrievable) |

### Interactive tools (feat/lead-tools) — all PROTOTYPES, labelled on-page
| Item | Route | Status | Data still needed from organisers |
|---|---|---|---|
| 30-Second Speaker Booth | /booth | implemented (browser-only; Web Speech API) | official topic list, scoring method |
| Certificate Streak simulator | /streak | implemented | official level ladder and thresholds (only "Newcomer" confirmed) |
| LinkedIn Portfolio Builder | /linkedin-builder | implemented | original post templates |
| Find Your Perfect Circle | /circle-match | implemented (placeholder mapping) | official recommendation mapping |
| "Peers online now" block | n/a | deliberately not recreated (no live data) | — |

### Governance, gallery, contact (feat/lead-governance)
| Item | Route | Status |
|---|---|---|
| Core Committee directory | /committee | implemented as honest "rosters pending" state; no member data |
| 7 executive privileges (3 flagged "Organisation claim, unverified": endowment, community fund, classified privileges) | /committee | implemented |
| Accountability policy (5 principles + tiers, public text) | /governance | implemented |
| Gallery with 5 filters | /gallery | filters implemented; items PENDING (empty-state shown) |
| Collaborate (3 tracks), applications, volunteer confirm + prefilled WhatsApp | /contact | implemented |
| Impact & Brand report | /impact | partial: claimed stats only; full report PENDING |
| Member portal / Master Admin | n/a | RESTRICTED: documented only, not recreated |
Also added vercel.json (SPA rewrites) and moved desktop nav breakpoint to xl for 12 items.

## Update 2026-12-18 — homepage text supplied by project lead
Source: full text of the original homepage (copied from interactup.in by the project lead). Treated as CONFIRMED copy.

| Original section | New destination | Source status | Build status |
|---|---|---|---|
| Active Competitions (Be a Co-Founder; Nexus Hackathon; The Great Debate; Valuation Vanguard 2026; Impromptu Debates; Connect Circle Wellness Mixer; Soft Skills Casing Challenge) | `/competitions` (filterable) + "On now" band on Home | CONFIRMED copy. No dates or deadlines in source, so none shown | implemented |
| Competition registration ("Apply Now & Register") | Per-card button | Destination NOT in source. Hackathon uses the Unstop link supplied by the lead; the other six use the official WhatsApp contact with a pre-filled message, labelled "form link not yet captured" | partial: real form URLs still needed |
| Centralised Application Portal (WhatsApp + 8 programmes) | `/apply` | Descriptions CONFIRMED. Form URLs known only for WhatsApp community and Mind Nutrients | partial: 7 form URLs still needed |
| Impact claim "120+ Public Speaking & Debate Showcases" | `STATS`, Home strip, Impact, Students | Organisation claim, unverified | implemented |
| Pathways, 13 initiatives, live-project tracks, college benefits (7), FAQ | already present from earlier work; text matches the pasted copy | CONFIRMED | implemented |
| Daylight Mode toggle, Team Login (original UI) | not recreated: site is dark-only by design; member/admin access is out of scope for a static prototype | CONFIRMED (exists) | deliberately omitted |

Notes: homepage says "6,000+ members across 45+ Premier Campuses"; an older announcement cites 5,000 members (May 2026). Kept as a recorded conflict. The Career Vault / Core Committee benefit claims remain flagged as unverified.
