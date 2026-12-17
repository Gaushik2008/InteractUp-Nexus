import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import Ext from '../components/Ext'
import { Link } from 'react-router-dom'
import { COLLEGE_BENEFITS, COLLAB_TRACKS } from '../data/content'
import { LINKS } from '../data/links'
export default function Colleges() {
  return (<>
    <PageHeader eyebrow="College & university partnerships" title="Launch an official InteractUp chapter on your campus">Partner with our National Committees to bring verified campus visibility, student-support R&D, live industry projects, curated internships, and international delegation pathways to students across every academic stream.</PageHeader>
    <Section title="Benefits partner colleges unlock" eyebrow="Plus ongoing opportunities disclosed to official chapters">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{COLLEGE_BENEFITS.map(([tag, t, d]) => <article key={t} className="card"><p className="text-xs text-accent-400">{tag}</p><h3 className="mt-1 text-lg font-bold">{t}</h3><p className="mt-2 text-slate-300">{d}</p></article>)}</div>
    </Section>
    <Section alt title="Three ways to collaborate">
      <ol className="grid gap-4 md:grid-cols-3">{COLLAB_TRACKS.map(([t, d]) => <li key={t} className="card"><h3 className="font-bold">{t}</h3><p className="mt-2 text-slate-300">{d}</p></li>)}</ol>
      <div className="mt-8 flex flex-wrap gap-3"><Ext href={LINKS.whatsappContact}>Request partner chapter details</Ext><Link className="btn-ghost" to="/immersion">See the New Delhi immersion</Link><Link className="btn-ghost" to="/partners">Brand & audit partnerships</Link></div>
    </Section></>)
}
