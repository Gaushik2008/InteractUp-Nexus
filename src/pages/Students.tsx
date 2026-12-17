import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import Ext from '../components/Ext'
import { Link } from 'react-router-dom'
import { PATHWAYS, STATS } from '../data/content'
import { LINKS } from '../data/links'
export default function Students() {
  return (<>
    <PageHeader eyebrow="Students & young professionals" title="Development & happiness, built for every stream">A 100% free community for students across Engineering, Medical, Law, Management, Commerce, Arts & Sciences, plus working professionals and founders.</PageHeader>
    <Section eyebrow="Our work promise" title="Pathways for every stage">
      <div className="grid gap-4 md:grid-cols-3">{PATHWAYS.map(p => <article key={p.who} className="card"><p className="text-xs text-accent-400">{p.who}</p><h3 className="mt-1 text-lg font-bold">{p.title}</h3><p className="mt-3 text-slate-300">{p.body}</p></article>)}</div>
    </Section>
    <Section alt eyebrow="Claimed by the organisation" title="InteractUp at a glance">
      <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">{STATS.map(([a, b]) => <div key={a} className="card"><dt className="font-display text-2xl font-extrabold text-white">{a}</dt><dd className="mt-1 text-sm text-slate-400">{b}</dd></div>)}</dl>
    </Section>
    <Section title="Start today">
      <div className="flex flex-wrap gap-3"><Ext href={LINKS.whatsappCommunity}>Join official WhatsApp</Ext><Ext kind="ghost" href={LINKS.linkedin}>Follow on LinkedIn</Ext><Link className="btn-ghost" to="/initiatives">Browse all 13 initiatives</Link><Link className="btn-ghost" to="/faq">Read the FAQ</Link></div>
    </Section></>)
}
