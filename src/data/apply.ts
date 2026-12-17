// Source: interactup.in "Centralized Application Portal" (pasted 2026-12-18). Descriptions CONFIRMED.
// Form URLs were not in the source. Only links already supplied by the project lead are attached; the rest are
// marked pending and route to the official WhatsApp contact. Do not replace with guessed URLs.
import { LINKS } from './links'

export type Programme = { title: string; body: string; url?: string; note?: string }

export const APPLY: Programme[] = [
  { title: 'InteractUp WhatsApp Official', body: 'Main entry point to communicate, interact and join weekend debates.', url: LINKS.whatsappCommunity },
  { title: 'Connect Circle Registration', body: 'Join curated emotional wellness circles of 10-12 peers.' },
  { title: 'Certified Fluency Coaching', body: "Secure your place in Shweta Shukla's weekly 4-person coaching." },
  { title: 'LinkedIn Personal Branding', body: 'Paid lifetime access to accelerate reach and network selflessly.', note: 'Paid programme, as described by InteractUp' },
  { title: 'Mind Nutrients Peer Network', body: 'Apply to the invite-only weekly hard-skills micro-sharing network.', url: LINKS.mindNutrientsForm },
  { title: 'Blueprint Syndicate Partners', body: 'Apply to co-create business ideas and co-lead startup projects.' },
  { title: 'Weirdo Theatre Collective', body: 'Volunteer for writing, script-reading and live acting meetups.' },
  { title: 'Professionals Network (City Meetups)', body: 'Submit details to join local working-professional city networking meetups across all fields.' },
  { title: 'Professionals Network (Corporate & Referrals)', body: 'Submit details to unlock cross-industry corporate chapters and referrals across every domain.' },
]

export const waLink = (topic: string) =>
  `${LINKS.whatsappContact}?text=${encodeURIComponent(`Hi InteractUp, I'd like to apply / register for: ${topic}`)}`
