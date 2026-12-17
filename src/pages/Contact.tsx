import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import Ext from '../components/Ext'
import { useState } from 'react'
import { COLLAB, VOLUNTEER_MSG } from '../data/governance'
import { LINKS } from '../data/links'
export default function Contact() {
  const [confirm, setConfirm] = useState(false)
  return (<><PageHeader eyebrow="Centralised application portal" title="Contact & apply">Access open registration forms and contact community admins directly. All student matches are completely free.</PageHeader>
    <Section title="Collaborate with InteractUp"><p className="mb-4 text-slate-300">Choose how your college or organisation would like to partner with InteractUp's pan-India network (organisation claim: 6,000+ members across 45+ campuses).</p>
      <ul className="grid gap-4 md:grid-cols-3">{COLLAB.map(([t, d]) => <li key={t} className="card"><h3 className="font-bold">{t}</h3><p className="mt-2 text-slate-300">{d}</p></li>)}</ul>
      <div className="mt-6"><Ext href={LINKS.whatsappContact}>Chat on WhatsApp (+91 83838 48516)</Ext></div></Section>
    <Section alt title="Applications"><div className="flex flex-wrap gap-3"><Ext href={LINKS.pitchDeckForm}>Submit pitch deck</Ext><Ext kind="ghost" href={LINKS.mindNutrientsForm}>Apply for Mind Nutrients</Ext><Ext kind="ghost" href={LINKS.whatsappCommunity}>Join the community</Ext></div></Section>
    <Section title="Volunteer for the NGO & the National Core Committee"><div id="volunteer">
      {!confirm ? <button className="btn-primary" onClick={() => setConfirm(true)}>Want to volunteer?</button> : <div role="dialog" aria-label="Confirm volunteering inquiry" className="card max-w-xl"><h3 className="font-bold text-white">Confirm volunteering inquiry</h3><p className="mt-2 text-slate-300">You are about to open WhatsApp (+91 83838 48516) with this pre-filled message:</p><blockquote className="mt-3 rounded bg-ink-900 p-3 text-sm text-slate-200">"{VOLUNTEER_MSG}"</blockquote><div className="mt-4 flex flex-wrap gap-3"><Ext href={`https://api.whatsapp.com/send?phone=918383848516&text=${encodeURIComponent(VOLUNTEER_MSG)}`}>Yes, proceed to WhatsApp</Ext><button className="btn-ghost" onClick={() => setConfirm(false)}>Cancel</button></div></div>}</div></Section></>)
}
