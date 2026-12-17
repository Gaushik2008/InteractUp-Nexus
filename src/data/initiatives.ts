export type Category = 'Soft Skills & Stage' | 'Hard Skills & Careers' | 'Execution & Startups' | 'Wellness & Global'
export interface Initiative { name: string; tagline: string; description: string }
// Text from interactup.in (CONFIRMED). Category grouping for filter tabs is PARTIALLY VERIFIED (filter membership not read from DOM).
export const INITIATIVES: Initiative[] = [
  { name: 'Core Student Community', tagline: 'Mock interviews & contests', description: 'Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.' },
  { name: 'InteractUp Professionals', tagline: 'Networking & career moves', description: 'Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.' },
  { name: 'Fluency & Weekend Sessions', tagline: 'Soft & interpersonal skills', description: 'Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear—100% free.' },
  { name: 'Mind Nutrients', tagline: 'Valuations, AI & strategy', description: 'Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.' },
  { name: 'Live Projects', tagline: 'Audits, research & corporate', description: 'Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.' },
  { name: 'InspireTalk (Leadership)', tagline: 'Leaders & founders', description: 'Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.' },
  { name: 'Theatre Group', tagline: 'Stage acting & expression', description: 'Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.' },
  { name: 'LinkedIn Personal Branding', tagline: 'Profile & audience growth', description: 'Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.' },
  { name: 'Blueprint Syndicate', tagline: 'Build & test new ideas', description: 'Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live.' },
  { name: 'Start-Up Group', tagline: 'Funding expos & summits', description: 'Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.' },
  { name: 'Connect Circle', tagline: 'Friendships & wellbeing', description: 'Warm, supportive peer circles where strangers become real friends—helping members beat stress, isolation, and loneliness.' },
  { name: 'InteractUp Social', tagline: 'Schools & community care', description: 'Grassroots social welfare drives across schools and local communities delivering education support and civic impact.' },
  { name: 'InteractUp International', tagline: 'Global delegates & summits', description: 'Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and cross-border exchanges.' },
]
export const LIVE_PROJECTS = [
  { name: 'Mystery Audit', note: 'Past live project', description: 'Pan-India store, branch & customer experience audits. On-ground customer experience evaluations, branch service-quality checks, and compliance reporting across multiple Indian cities.' },
  { name: 'Fixed Asset Audit', note: 'Past live project', description: 'Physical asset verification, tagging & location reconciliation.' },
  { name: 'Stock Audit', note: 'Past live project', description: 'Warehouse & retail physical inventory verification.' },
  { name: 'Pan-India Market & Youth Research', note: 'Pan-India track', description: 'Primary field surveys, retail checks & youth consumer insights.' },
  { name: 'Campus Activation & Youth Awareness', note: 'Pan-India track', description: '45+ campus outreach, product launches & brand awareness drives.' },
  { name: 'Corporate Collaborations & Competitions', note: 'Pan-India track', description: 'Custom corporate collaborations, case leagues & managed competitions.' },
]
