import PageHeader from '../components/PageHeader'
import { LIVE_PROJECTS } from '../data/initiatives'
import { LINKS } from '../data/links'
export default function Partners() {
  return (<><PageHeader eyebrow="Companies, brands & partners" title="Live projects & real-world execution">Vetted multidisciplinary student cohorts execute structured on-ground assignments across Indian cities (Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata, Tier-2/3 hubs).</PageHeader>
    <section className="section"><div className="container-page grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {LIVE_PROJECTS.map(p => <article key={p.name} className="card"><p className="text-xs text-accent-400">{p.note}</p><h2 className="mt-1 text-xl font-bold">{p.name}</h2><p className="mt-2 text-slate-300">{p.description}</p></article>)}
    </div><div className="container-page mt-8"><a className="btn-primary" href={LINKS.whatsappContact} target="_blank" rel="noreferrer noopener">Discuss a partnership on WhatsApp</a></div></section></>)
}
