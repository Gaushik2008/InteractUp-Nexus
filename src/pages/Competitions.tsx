import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { COMPETITIONS, COMPETITION_KINDS } from '../data/competitions'
import { waLink } from '../data/apply'

export default function Competitions() {
  const [f, setF] = useState<(typeof COMPETITION_KINDS)[number]>('All')
  const list = COMPETITIONS.filter(c => f === 'All' || c.kind === f)
  return (<>
    <PageHeader eyebrow="Competitions & challenges" title="Don't just watch. Jump in!">Debates, finance, entrepreneurship and impromptu speaking, plus the Nexus hackathon itself. Dates and deadlines are announced by InteractUp; confirm them before you register.</PageHeader>
    <section className="section"><div className="container-page">
      <div role="tablist" aria-label="Filter by type" className="flex flex-wrap gap-2">
        {COMPETITION_KINDS.map(k => <button key={k} role="tab" aria-selected={f === k} onClick={() => setF(k)} className="tab">{k}</button>)}
      </div>
      <div key={f} className="swap mt-8 grid gap-6 md:grid-cols-2">
        {list.map((c, n) => (
          <article key={c.id} style={{ ['--i' as string]: n } as React.CSSProperties} className="card card-hover flex flex-col">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-400">{c.kind}</p>
            <h2 className="mt-3 !text-2xl !leading-tight">{c.title}</h2>
            <p className="mt-4 text-slate-300">{c.body}</p>
            {c.facts && <ul className="mt-4 grid gap-1.5 border-l-2 border-accent-400 pl-4 text-sm text-slate-100">{c.facts.map(x => <li key={x}>{x}</li>)}</ul>}
            <div className="mt-auto pt-6">
              {c.registerUrl
                ? <a className="btn-primary" href={c.registerUrl} target="_blank" rel="noopener noreferrer">Register on Unstop →</a>
                : <><a className="btn-primary" href={waLink(c.title)} target="_blank" rel="noopener noreferrer">Register via WhatsApp →</a>
                  <p className="mt-2 font-mono text-[11px] text-slate-500">Official form link not yet captured; the team will send it.</p></>}
            </div>
          </article>))}
      </div>
    </div></section>
  </>)
}
