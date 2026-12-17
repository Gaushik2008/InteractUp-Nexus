import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Prototype from '../components/Prototype'
import Ext from '../components/Ext'
import { LINKS } from '../data/links'
const Q = [
  { q: '1. What is your current profile?', o: ['Undergraduate Student (All Streams & Disciplines)', 'Postgraduate or Specialized Degree (Any Field)', 'Early Stage Founder or Entrepreneur', 'General Corporate Working Professional', 'Creative Writer, Actor, or Artist'] },
  { q: '2. What is your highest upskilling priority?', o: ['Impromptu Speaking, Stage Fear & Fluency', 'Personal Branding & LinkedIn Networks', 'Mental Wellness, Support & True Friends', 'Structured Problem-Solving, Casework & Analytical Skills', 'Pitching Startups & Raising Venture Funding'] },
  { q: '3. What is your weekly commitment capability?', o: ['Highly consistent: Active weekly meetings', 'Flexible: Bi-weekly workshops & panels', 'Casual: Weekend debates & open DMs'] },
]
// Mapping is PLACEHOLDER logic written for this prototype (official mapping not available). Names are real initiatives.
const BY_PROFILE = [['Core Student Community'], ['Core Student Community', 'Mind Nutrients'], ['Start-Up Group', 'Blueprint Syndicate'], ['InteractUp Professionals'], ['Theatre Group']]
const BY_PRIORITY = [['Fluency & Weekend Sessions'], ['LinkedIn Personal Branding'], ['Connect Circle'], ['Mind Nutrients', 'Live Projects'], ['Start-Up Group']]
const BY_TIME = [['Fluency & Weekend Sessions'], ['Mind Nutrients'], ['Connect Circle']]
export default function CircleMatch() {
  const [ans, setAns] = useState<number[]>([]); const step = ans.length; const done = step === Q.length
  const result = done ? [...new Set([...BY_PRIORITY[ans[1]], ...BY_PROFILE[ans[0]], ...BY_TIME[ans[2]]])].slice(0, 4) : []
  return (<><PageHeader eyebrow="Find your perfect circle" title="Which InteractUp initiatives fit you?">Answer 3 brief questions.</PageHeader>
    <section className="section"><div className="container-page max-w-3xl"><Prototype>recommendations come from simple placeholder matching logic built for this concept, using real InteractUp initiative names. The original site's "peers online now" block is intentionally not recreated, because it would imply live data we don't have.</Prototype>
      {!done ? <fieldset className="card"><legend className="font-bold text-white">{Q[step].q}</legend><div className="mt-4 grid gap-2">{Q[step].o.map((o, i) => <button key={o} className="btn-ghost !h-auto !justify-start !whitespace-normal py-3 text-left" onClick={() => setAns([...ans, i])}>{o}</button>)}</div><p className="mt-4 text-sm text-slate-400">Question {step + 1} of 3</p></fieldset>
      : <div className="card"><h2 className="text-xl font-bold">Your curated initiatives match</h2><ul className="mt-4 list-disc space-y-1 pl-5 text-slate-200">{result.map(r => <li key={r}>{r}</li>)}</ul>
        <div className="mt-6 flex flex-wrap gap-3"><Link className="btn-primary" to="/initiatives">See initiative details</Link><Ext kind="ghost" href={LINKS.whatsappCommunity}>Join WhatsApp community</Ext><button className="btn-ghost" onClick={() => setAns([])}>Restart quiz</button></div></div>}
    </div></section></>)
}
