/**
 * Verified public content only. Anything not confirmed on interactup.in is NOT here.
 * Status per item is tracked in docs/CONTENT_INVENTORY.md.
 */

export const LINKS = {
  site: 'https://interactup.in/',
  immersion: 'https://interactup.in/immersion.html',
  booth: 'https://interactup.in/booth',
  linkedin: 'https://www.linkedin.com/company/interactup/',
  instagram: 'https://www.instagram.com/interactup/',
  whatsappCommunity: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  whatsappContact: 'https://wa.me/918383848516',
  startupForm: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  mindNutrientsForm: 'https://forms.gle/HPDf9FKAobU9k91t7',
} as const

export const WHATSAPP_NUMBER = '918383848516'

export const TAGLINE = "You don't have to be great to start, but you have to start to be great."

/** Claims made by the organisation. Not independently verified. */
export const CLAIMS = [
  { value: '6,000+', label: 'members' },
  { value: '45+', label: 'campus chapters' },
] as const

export type Audience = {
  slug: string
  title: string
  to: string
  blurb: string
  cta: string
}

export const AUDIENCES: Audience[] = [
  {
    slug: 'students',
    title: 'Students & young professionals',
    to: '/students',
    blurb: 'Practise speaking, join domain circles, take on live projects and build a credible public profile.',
    cta: 'Find your circle',
  },
  {
    slug: 'colleges',
    title: 'Colleges & institutions',
    to: '/colleges',
    blurb: 'Host a campus chapter or bring a cohort to the Delhi immersion programme.',
    cta: 'Explore partnerships',
  },
  {
    slug: 'partners',
    title: 'Companies, brands & partners',
    to: '/partners',
    blurb: 'Commission audits, research, campus activations and competitions with a young, engaged community.',
    cta: 'Work with us',
  },
  {
    slug: 'community',
    title: 'Community & founders',
    to: '/community',
    blurb: 'Join events and peer learning, pitch a startup or find a co-founder.',
    cta: 'Join the community',
  },
]

export type Initiative = { id: number; name: string; note?: string }

/** The 13 specialised initiatives. Notes only where confirmed; full descriptions are PENDING. */
export const INITIATIVES: Initiative[] = [
  { id: 1, name: 'Core Student Community' },
  { id: 2, name: 'InteractUp Professionals' },
  { id: 3, name: 'Fluency & Weekend Sessions', note: 'Fluency batches' },
  { id: 4, name: 'Mind Nutrients', note: 'Peer teaching, by invitation' },
  { id: 5, name: 'Live Projects' },
  { id: 6, name: 'InspireTalk (Leadership)' },
  { id: 7, name: 'Theatre Group' },
  { id: 8, name: 'LinkedIn Personal Branding' },
  { id: 9, name: 'Blueprint Syndicate' },
  { id: 10, name: 'Start-Up Group' },
  { id: 11, name: 'Connect Circle' },
  { id: 12, name: 'InteractUp Social' },
  { id: 13, name: 'InteractUp International', note: 'Monthly meets' },
]

export const LIVE_PROJECTS = [
  'Mystery Audit',
  'Fixed Asset Audit',
  'Stock Audit',
  'Pan-India Market & Youth Research',
  'Campus Activation & Youth Awareness',
  'Corporate Collaborations & Competitions',
] as const

export const NAV = [
  { to: '/students', label: 'Students' },
  { to: '/colleges', label: 'Colleges' },
  { to: '/partners', label: 'Partners' },
  { to: '/community', label: 'Community' },
  { to: '/programmes', label: 'Programmes' },
  { to: '/booth', label: 'Speaker Booth' },
] as const

export const IMMERSION = {
  ratePerStudentPerDay: 3000,
  minStudents: 20,
  dayOptions: [2, 4, 7],
  location: 'New Delhi',
  cycle: ['Applied Simulation', 'Facilitated Debrief', '360° Observation', 'Faculty Insights'],
  arenas: ['AdMack (advertising campaign)', 'Business Pitch', 'The Spotlight Arena & Creative Showdown'],
  included: ['Accommodation', 'Meals', 'Workshops', 'Mind games', 'Sightseeing', 'Coordination'],
  mindGameFilters: ['Strategy & Logic', 'Technical & Market', 'Leadership & Ethics'],
} as const
