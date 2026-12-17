import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import Ext from '../components/Ext'
import { Link } from 'react-router-dom'
import { PRIVILEGES } from '../data/governance'
import { LINKS } from '../data/links'
export default function Committee() {
  return (<>
    <PageHeader eyebrow="Leadership & governance" title="National Core Committee">Recognising the student and alumni leadership who steered InteractUp across diverse operational tenures. Meet the people united by a shared purpose of empowering individuals, nurturing talent, and creating opportunities for growth.</PageHeader>
    <Section title="Directory by tenure"><p className="card text-slate-300">Tenure rosters and profiles are under curation by the organisation and will be published here once supplied. Member names, photos and records are not shown on this concept site.</p><div className="mt-6 flex flex-wrap gap-3"><Ext href={LINKS.instagram} kind="ghost">@interactup on Instagram</Ext><Link className="btn-ghost" to="/governance">Accountability policy</Link></div></Section>
    <Section alt eyebrow="Executive & volunteer privilege charter" title="Benefits of National Core Committee membership">
      <p className="mb-4 max-w-3xl text-slate-300">If you are a member of the National Core Committee and are volunteering for the NGO, the organisation states you will receive the following benefits.</p>
      <p role="note" className="mb-6 rounded-lg border border-accent-400/40 bg-accent-400/10 px-4 py-3 text-sm text-accent-400">Items marked "Organisation claim" describe financial or long-term benefits as stated by InteractUp. They have not been independently verified here and are not guarantees. Confirm terms directly with the organisation.</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{PRIVILEGES.map(p => <article key={p.title} className="card"><p className="text-xs text-accent-400">{p.tag}</p><h3 className="mt-1 font-bold">{p.title}</h3><p className="mt-2 text-sm text-slate-300">{p.body}</p>{p.flag && <p className="mt-3 inline-block rounded-full border border-accent-400/50 px-2 py-0.5 text-xs text-accent-400">Organisation claim, unverified</p>}</article>)}</div>
      <div className="mt-8"><Link className="btn-primary" to="/contact#volunteer">Want to volunteer?</Link></div>
    </Section>
    <Section title="Member portal"><p className="card text-slate-300">The original site has a members-only portal (leaderboard, tasks, peer ratings, personal records, Career Vault) and an administrator console. These are restricted features that need real authentication and role-based access. They are intentionally not recreated on this public concept site.</p></Section></>)
}
