import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import Ext from '../components/Ext'
import { ANNOUNCEMENTS, STARTUP, MIND_NUTRIENTS } from '../data/content'
import { LINKS } from '../data/links'
export default function Community() {
  return (<>
    <PageHeader eyebrow="Communities, events & founders" title="Don't just watch. Jump in!">Weekly fluency batches, debates, competitions, a startup lab and invite-only peer learning.</PageHeader>
    <Section eyebrow="Builders launchpad" title="Startup Launchpad">
      <p className="max-w-3xl text-slate-300">{STARTUP.intro}</p>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">{STARTUP.items.map(([t, d]) => <li key={t} className="card"><h3 className="font-bold">{t}</h3><p className="mt-2 text-slate-300">{d}</p></li>)}</ul>
      <div className="mt-6"><Ext href={LINKS.pitchDeckForm}>Submit pitch deck (Google Form)</Ext></div>
    </Section>
    <Section alt eyebrow="Peer intellectual hub" title="Mind Nutrients">
      <p className="max-w-3xl text-slate-300">{MIND_NUTRIENTS.intro}</p>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">{MIND_NUTRIENTS.benefits.map(b => <li key={b} className="card">{b}</li>)}</ul>
      <p className="mt-6 text-slate-300">Batches are invite-only to preserve quality of sharing.</p>
      <div className="mt-4"><Ext href={LINKS.mindNutrientsForm}>Apply for invite allocation</Ext></div>
    </Section>
    <Section eyebrow="Archive" title="Announcements & newsletters">
      <p className="mb-4 text-sm text-slate-400">These items are dated May 2026 and are shown as archive, not as current offers. Member counts reflect figures at the time.</p>
      <div className="grid gap-4 md:grid-cols-3">{ANNOUNCEMENTS.map(a => <article key={a.title} className="card"><p className="text-xs text-accent-400">{a.tag}</p><h3 className="mt-1 font-bold">{a.title}</h3><p className="mt-2 text-sm text-slate-300">{a.body}</p></article>)}</div>
    </Section></>)
}
