import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { INITIATIVES } from '../data/initiatives'
// Filter names are the official ones; which initiative sits under which filter is our best mapping (PARTIALLY VERIFIED).
const GROUPS: Record<string, string[]> = {
  'Soft Skills & Stage': ['Core Student Community', 'Fluency & Weekend Sessions', 'InspireTalk (Leadership)', 'Theatre Group'],
  'Hard Skills & Careers': ['InteractUp Professionals', 'Mind Nutrients', 'LinkedIn Personal Branding'],
  'Execution & Startups': ['Live Projects', 'Blueprint Syndicate', 'Start-Up Group'],
  'Wellness & Global': ['Connect Circle', 'InteractUp Social', 'InteractUp International'],
}
export default function Initiatives() {
  const [f, setF] = useState('All')
  const list = f === 'All' ? INITIATIVES : INITIATIVES.filter(i => GROUPS[f].includes(i.name))
  return (<><PageHeader eyebrow="13 specialised ecosystems" title="Everything under one roof">From stage fear and valuations to live projects and global exchanges.</PageHeader>
    <section className="section"><div className="container-page">
      <div role="group" aria-label="Filter initiatives" className="flex flex-wrap gap-2">{['All', ...Object.keys(GROUPS)].map(x => <button key={x} aria-pressed={f === x} onClick={() => setF(x)} className="tab">{x}</button>)}</div>
      <p className="mt-4 text-sm text-slate-400" aria-live="polite">Showing {list.length} of {INITIATIVES.length} initiatives</p>
      <div key={f} className="swap mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{list.map((i, n) => <article key={i.name} style={{ ['--i' as string]: n } as React.CSSProperties} className="card card-hover"><p className="text-xs text-accent-400">{i.tagline}</p><h2 className="mt-1 text-xl font-bold">{i.name}</h2><p className="mt-2 text-slate-300">{i.description}</p></article>)}</div>
    </div></section></>)
}
