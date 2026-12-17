// Source: interactup.in homepage "Active Competitions" (text pasted by project lead, 2026-12-18). CONFIRMED copy.
// Dates / deadlines were NOT in the source, so none are shown. Registration destinations: only the hackathon's
// (Unstop) is known; everything else routes to the official WhatsApp contact until the real form link is captured.
export type Competition = {
  id: string
  kind: 'Active Competition' | 'Live Workshop' | 'Ongoing Challenge'
  title: string
  body: string
  facts?: string[]
  registerUrl?: string // official registration URL if known
}

export const COMPETITIONS: Competition[] = [
  {
    id: 'cofounder', kind: 'Active Competition',
    title: "Be a Co-Founder: Build India's Next Social Experiences Brand",
    body: "An experiential entrepreneurship competition for aspiring entrepreneurs who want to move beyond business ideas and build a real, scalable venture in the social experiences industry. Participants identify market opportunities, develop concepts, design business models, plan operations, build customer acquisition strategies and solve real business challenges. The strongest performers may join the venture as Co-Founders or founding-team leaders.",
    facts: ['Investment of up to ₹1,00,000 for the most promising venture, subject to evaluation and mutually agreed terms (as stated by InteractUp)'],
  },
  {
    id: 'nexus', kind: 'Active Competition',
    title: 'InteractUp Nexus National Hackathon',
    body: "A multi-round, project-based competition where innovation meets technology. Participants redesign, develop and deploy a functional version of InteractUp's website, using any tools, including AI.",
    facts: ['₹50,000 prize pool', 'Additional ₹50,000 exceptional-work bonus', 'Internship opportunities'],
    registerUrl: 'https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645',
  },
  {
    id: 'debate', kind: 'Active Competition',
    title: 'The Great Debate: Delimitation and the Future of Political Representation',
    body: "A national-level debate competition for students and young professionals on a major democratic and constitutional question: the balance between population-based representation and federal fairness. Through assigned-side arguments, crossfire and surprise motions, participants test critical thinking, research, public speaking, rebuttal and quick decision-making while engaging with opposing perspectives.",
  },
  {
    id: 'valuation', kind: 'Active Competition',
    title: 'Valuation Vanguard 2026',
    body: "A finance competition with free live mentorship on financial modelling and valuation, from basics to advanced. Participants then pick a company, analyse its business model, industry, financials, growth, risks and valuation, and present a concise research report. Covers investment banking, equity research and corporate finance, with hands-on learning, industry exposure, networking and career guidance.",
    facts: ['Free live mentorship sessions'],
  },
  {
    id: 'impromptu', kind: 'Active Competition',
    title: 'Impromptu Debates & Stage Presence',
    body: 'A quick, fun impromptu speaking challenge: get a surprise topic, share your ideas in 2 minutes, and claim your certified winner badge. Friendly and supportive.',
    facts: ['2-minute speech', 'Certified winner badge'],
  },
  {
    id: 'mixer', kind: 'Live Workshop',
    title: 'Connect Circle Wellness Mixer',
    body: 'A curated wellness session for making authentic friends: share stories, play bonding games and connect with people who support your mental health and soft-skills goals.',
  },
  {
    id: 'casing', kind: 'Ongoing Challenge',
    title: 'Collaborative Soft Skills Casing Challenge',
    body: 'Solve practical business and social problems in friendly groups of 3. Builds team leadership, active communication and confident collaboration.',
    facts: ['Teams of 3'],
  },
]

export const COMPETITION_KINDS = ['All', 'Active Competition', 'Live Workshop', 'Ongoing Challenge'] as const
