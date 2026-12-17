/**
 * Single typed source of public content. Wording is paraphrased from the official site audit.
 * `status` follows the hackathon audit scale; see docs/CONTENT_INVENTORY.md.
 */
export type Status = 'CONFIRMED' | 'PARTIALLY VERIFIED' | 'PENDING' | 'HISTORICAL' | 'RESTRICTED'
export type Category = 'Soft Skills & Stage' | 'Hard Skills & Careers' | 'Execution & Startups' | 'Wellness & Global'

export interface Initiative { n: number; tag: string; title: string; desc: string; category: Category }

// Category grouping comes from one audit pass and is PARTIALLY VERIFIED; the card text is CONFIRMED.
export const INITIATIVES: Initiative[] = [
  { n: 1, tag: 'Mock Interviews & Contests', title: 'Core Student Community', desc: 'Mock interviews, national speaking competitions and peer learning for students from every stream.', category: 'Soft Skills & Stage' },
  { n: 2, tag: 'Networking & Career Moves', title: 'InteractUp Professionals', desc: 'Cross-industry networking meetups where working professionals share jobs, referrals and insights.', category: 'Hard Skills & Careers' },
  { n: 3, tag: 'Soft & Interpersonal Skills', title: 'Fluency & Weekend Sessions', desc: 'Weekly certified fluency batches, impromptu debates and interpersonal skill circles.', category: 'Soft Skills & Stage' },
  { n: 4, tag: 'Valuations, AI & Strategy', title: 'Mind Nutrients', desc: 'Invite-only peer sessions on financial valuation, AI updates and tools, and business strategy.', category: 'Hard Skills & Careers' },
  { n: 5, tag: 'Audits, Research & Corporate', title: 'Live Projects', desc: 'Multi-city assignments such as stock and asset audits, market research and corporate collaborations.', category: 'Execution & Startups' },
  { n: 6, tag: 'Leaders & Founders', title: 'InspireTalk (Leadership)', desc: 'Speaker sessions with industry leaders, vice presidents and founders.', category: 'Wellness & Global' },
  { n: 7, tag: 'Stage Acting & Expression', title: 'Theatre Group', desc: 'Acting, storytelling and scriptwriting collectives that build vocal projection.', category: 'Soft Skills & Stage' },
  { n: 8, tag: 'Profile & Audience Growth', title: 'LinkedIn Personal Branding', desc: 'Profile optimisation, LinkedIn reach growth and CV reviews.', category: 'Hard Skills & Careers' },
  { n: 9, tag: 'Build & Test New Ideas', title: 'Blueprint Syndicate', desc: 'A collaborative group for designing business models and prototyping concepts.', category: 'Execution & Startups' },
  { n: 10, tag: 'Funding Expos & Summits', title: 'Start-Up Group', desc: 'Connects early-stage startups with funding expos, venture capital and pitch arenas.', category: 'Execution & Startups' },
  { n: 11, tag: 'Friendships & Wellbeing', title: 'Connect Circle', desc: 'Peer circles for reducing stress, isolation and loneliness.', category: 'Wellness & Global' },
  { n: 12, tag: 'Schools & Community Care', title: 'InteractUp Social', desc: 'Grassroots welfare drives in schools and local communities.', category: 'Wellness & Global' },
  { n: 13, tag: 'Global Delegates & Summits', title: 'InteractUp International', desc: 'Monthly international youth conferences and cross-border exchanges.', category: 'Wellness & Global' },
]
export const CATEGORIES: Category[] = ['Soft Skills & Stage', 'Hard Skills & Careers', 'Execution & Startups', 'Wellness & Global']

export const LIVE_PROJECTS = [
  { title: 'Mystery Audit', desc: 'Store, branch and customer-experience audits.' },
  { title: 'Fixed Asset Audit', desc: 'Physical asset verification, tagging and location reconciliation.' },
  { title: 'Stock Audit', desc: 'Physical inventory checks in warehouses and retail.' },
  { title: 'Pan-India Market & Youth Research', desc: 'Field surveys, retail checks and youth consumer insights.' },
  { title: 'Campus Activation & Youth Awareness', desc: 'Campus outreach, product launches and awareness drives.' },
  { title: 'Corporate Collaborations & Competitions', desc: 'Custom corporate collaborations, case leagues and managed competitions.' },
]
export const PROJECT_CITIES = ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 hubs']

export const COLLEGE_BENEFITS = [
  { title: 'Campus Competitions', desc: 'Soft-skill and leadership competitions across all disciplines.' },
  { title: 'R&D Integration', desc: 'Joint research on skill workflows, with student-support techniques deployed on campus.' },
  { title: 'Campus Live Projects', desc: 'Industry projects brought to campus with measurable student impact.' },
  { title: 'Campus Internships', desc: 'Internship pathways matched to academic schedules and specialisations.' },
  { title: 'International Delegation Exposure', desc: 'Selected students can earn places in delegations from the monthly international meets.' },
  { title: 'Campus Immersion Programs', desc: 'Structured immersions, including the New Delhi Edition.' },
  { title: 'Other Evolving Benefits', desc: 'Further benefits shared with partner colleges as new initiatives launch.' },
]

export const PATHWAYS = {
  students: ['Leadership and future-ready skills', 'CV building and interview prep', 'Live projects and internships', 'Freelancing and volunteering', 'Resources on recent AI developments'],
  professionals: ['Online and offline networking meetups', 'Domain communities: Engineering, Medical, Law, Management, Finance & Tech', 'A savings and investment community', 'Project and freelancing opportunities'],
  founders: ['Funding opportunities and startup summits', 'Business exposure and meetups', 'Pitching competitions', 'An international testing ground for new ideas'],
}

export const FAQ = [
  { q: 'How can I practise public speaking for free?', a: 'Start with the free 30-second Speaker Booth for instant diagnostics, then join weekly fluency batches, Turncoat debates, extempore battles and international meets, all at no cost.' },
  { q: 'Can I join from outside India?', a: 'Yes. Besides 45+ campus chapters in India (a claim by InteractUp), the international arm runs online monthly global meets and open speaking cohorts across time zones.' },
  { q: 'How does InteractUp help with stage fear?', a: 'Through peer-led Connect Circles, progressive live speaking rounds (JAM, Debate, Mock Press, Storytelling, Theatre) and instant feedback on pace and filler words.' },
  { q: 'How can universities or companies partner?', a: 'Universities can launch an official college chapter for competitions, skill research, internships and delegations. Companies can collaborate on national events, youth engagement, market research and pan-India live audits.' },
]

export const MIND_NUTRIENT_TOPICS = ['AI workflows', 'Policy and law', 'Healthcare / tech', 'Strategy', 'Valuation']

export const COMMITTEE_BENEFITS: { title: string; note: string; flag?: boolean }[] = [
  { title: 'Official Offer Letter', note: 'Listed as available now; request by submitting an email on the original site.' },
  { title: 'Certificate of Tenure Completion', note: 'Issued after the tenure ends.' },
  { title: 'Letter of Recommendation', note: 'Performance-based; requires at least Tier 1 standing.' },
  { title: 'Executive Alum Guild', note: 'Access after the tenure.' },
  { title: 'Board Share & 20-Year Endowment', note: 'Claimed by InteractUp. Payouts are said to depend on merits versus demerits. Funding and audit terms are not published.', flag: true },
  { title: 'Annual Community Fund', note: 'Claimed by InteractUp as payable at tenure end. Terms are not published.', flag: true },
  { title: 'Further "Sovereign Privileges"', note: 'Described as a classified reveal; no details published.' },
]

export const DEMERIT_POLICY = [
  { range: '1–10 demerits', effect: 'Appreciation points reduced at 2×' },
  { range: '11–15 demerits', effect: 'Reduced at 3×' },
  { range: '16–31 demerits', effect: 'Reduced at 4× or more' },
  { range: '32+ demerits', effect: 'Administrative review and possible termination' },
]

export const IMMERSION = {
  competencies: ['Leadership & Decision-Making', 'Teamwork & Collaboration', 'Critical Thinking & Logic', 'Communication & Negotiation', 'Creativity & Innovation', 'Adaptability & Composure', 'Entrepreneurial Initiative', 'Analytical & Data Reasoning', 'Digital & Technical Fluency', 'Ethical Judgement', 'Executive Stage Presence', 'Crisis & Resource Management'],
  cycle: ['Applied Simulation', 'Facilitated Debrief', '360° Observation', 'Faculty Insights'],
  workshops: [
    { title: 'AdMack', desc: 'Turn an unexpected product brief into a persuasive advertising campaign.' },
    { title: 'Business Pitch', desc: 'Turn a raw concept into a structured pitch under time limits.' },
    { title: 'Spotlight Arena & Creative Showdown', desc: 'Spontaneous public speaking plus unconventional team challenges.' },
  ],
  mindGameCategories: ['Strategy & Logic', 'Technical & Market', 'Leadership & Ethics'],
  inclusions: ['Student accommodation', 'Meals', 'Structured immersion and market challenges', 'Expert-led workshops and facilitators', 'Behavioural tracking and InteractUp Credits', 'Curated mind games and technical sprints', 'Guided Delhi sightseeing', 'On-ground coordination and materials'],
  outcomes: ['Stronger confidence and public communication', 'Practical teamwork and leadership', 'Sharper analytical decision-making', 'Adaptability in unfamiliar environments', 'Entrepreneurial and quantitative thinking', 'Clear awareness of personal strengths', 'Cross-campus and metropolitan exposure', 'Access to future summits and arenas'],
  perStudentPerDay: 3000,
}
