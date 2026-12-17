# Content Inventory

Status key — Source: CONFIRMED / PARTIAL (partially verified) / PENDING / HISTORICAL / RESTRICTED.
Build: mapped → implemented → tested. "Implemented" means real content is on the page, not an empty section.
Method note: the official site was read through a summarising fetch tool; the full DOM, interactive states and the Unstop challenge body were NOT retrievable. Anything not listed as CONFIRMED needs a manual pass (see OFFICIAL_CONTENT.md).

| # | Original section | Known information | New destination | Functionality to preserve | Links to verify | Source | Build |
|---|---|---|---|---|---|---|---|
| 1 | Homepage hero / tagline | Tagline; free global public speaking, debate, leadership community; 6,000+ members, 45+ chapters (organisation claims) | `/` | Audience pathways | – | CONFIRMED (claims unverified) | implemented |
| 2 | Navigation | Home, Immersion, Speak Booth, Event Gallery, Streak Arena, Circle Matches, Announcements, National Core Committee, Startup Launch, Mind Nutrients, Impact & Brand | Navbar + footer | Single clear nav | – | CONFIRMED | implemented (re-grouped) |
| 3 | Audience pathways (student / professional / founder) | Each has own pathway; detail text not captured | `/students`, `/community` | Per-audience journeys | – | PARTIAL | partial |
| 4 | 13 initiatives | Names given by project lead; grouped by org into soft skills, hard skills, execution & startups, wellness & global (per-initiative group and descriptions not captured) | `/programmes`, home chips | Each initiative viewable | – | PARTIAL | names only |
| 5 | Live projects (6 categories) | Six names confirmed; detail per track not captured | `/programmes`, `/students`, `/partners` | Clickable track cards | – | PARTIAL | names only |
| 6 | College partnership benefits | Campus chapter for competitions, R&D, live projects, internships, international delegations (summary) | `/colleges` | – | – | PARTIAL | pending |
| 7 | Public Speaking Guide + FAQ | Four FAQ questions (free practice, global participation, stage-fear support, partnerships); answers not captured | not yet | Accordion | – | PARTIAL | pending |
| 8 | 30-Second Speaker Booth | Timed impromptu speech, waveform, transcription, scorecard (fluency, relevance, pace, filler words) | `/booth` | Record, timer, waveform, metrics | – | CONFIRMED (features) | implemented (own heuristic scoring) |
| 9 | Experience Gallery + archive filters | Existence only | not yet | Filters | – | PENDING | pending |
| 10 | Certificate Streak simulator | Win / lose / reset buttons; rank ladder (levels not captured) | not yet | Simulator | – | PARTIAL | pending |
| 11 | LinkedIn Portfolio Builder | Turns an accomplishment into a post, copy button | not yet | Generator + copy | – | PARTIAL | pending |
| 12 | Find Your Perfect Circle | 3 questions: profile, priority, time commitment; options/logic not captured | `/circle-finder` | 3-step quiz + result | – | PARTIAL | implemented (own options and logic) |
| 13 | Announcements + newsletters | Feed exists; items not captured | `/announcements` | Dated archive | – | PENDING | placeholder only |
| 14 | National Core Committee profiles + tenures | Directory exists; contents not captured | `/committee` | Profiles, tenures | – | PENDING | placeholder only |
| 15 | Career Vault + executive privileges | Letters of recommendation; "20-Year Sovereign Board Fund" profit share; "Community Fund" paid at tenure end. No terms/legal entity published | `/committee` (flagged) | – | – | PARTIAL — UNVERIFIED CLAIM, do not present as guaranteed | flagged |
| 16 | Member login + Member Portal | Sign-in, team leaderboard, peer review form, task claiming, demerit tracking | `/portal` | Behind real auth | – | RESTRICTED | placeholder (no backend) |
| 17 | Leaderboard, appreciation points/tasks/claims, peer ratings, personal logs, warnings | Concepts confirmed | `/portal` (future, authenticated) | Member-only | – | RESTRICTED | not built |
| 18 | Master Admin console | Points/warnings/demerits/tenures/passwords controls; client-visible master password; JSON export | none public | Server-side, role-protected only | – | RESTRICTED — security finding | deliberately not recreated |
| 19 | Startup Launchpad / co-founder matching | Invite-only startup feedback; form | `/community` | Form link | forms.gle/HYiU5XBBmQqhFTzx6 | PARTIAL | link implemented |
| 20 | Mind Nutrients | Invite-only peer learning; form | `/community`, initiative #4 | Form link | forms.gle/HPDf9FKAobU9k91t7 | PARTIAL | link implemented |
| 21 | Central application portal | Not captured | – | – | – | PENDING | pending |
| 22 | University Immersion | See OFFICIAL_CONTENT.md §Immersion: 4-stage cycle, arenas, 12 competencies (list not fully captured), market challenge, mind games, itinerary, estimator, contact form, 8 outcomes | `/colleges` | Estimator, form → WhatsApp | wa.me/918383848516 | CONFIRMED (summary) | partial: cycle, arenas, estimator, form done; market challenge, itinerary, outcomes, 12 competencies pending |
| 23 | Contact + social | WhatsApp contact, community group, LinkedIn, Instagram | Footer, CTAs | – | all four, untested | CONFIRMED (from user + site) | implemented |
| 24 | Impact & Brand section | Name only | – | – | – | PENDING | pending |
| 25 | Competitions table, leaderboard, recognition log | Mostly empty placeholders on original | – | – | – | HISTORICAL/placeholder | not built |
| 26 | Volunteering flow | Opens WhatsApp with pre-filled message | – | – | – | PARTIAL | pending |

Conflicts / notes: member count appears as "6,000+" (homepage) and "about 6,000" (booth). Two WhatsApp community links exist: lead-supplied `HrgxdxPQEn9DAlp4PFH6d0` (used) and a booth share link `DP8whg5bU2RAB50nalQCEU`. Hackathon group link `LVXuFXetdjK0S8jAUXOZgh` is for the competition, not for site visitors, and is not linked.

**The audit is NOT complete.** Rows 3–7, 9–11, 13–14, 21, 24, 26 need full-page inspection.
