import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import { Link } from 'react-router-dom'
// RESTRICTED area. This page documents member-facing features only. No credentials, records or admin controls exist on this public site.
const FEATURES = [
  ['Leaderboard & appreciation points', 'Ranks members by appreciation points earned across tenure.'],
  ['Appreciation tasks & claims', 'Browse open tasks and claim them to earn points.'],
  ['Peer appreciation', 'Members recognise each other; ratings stay confidential to administrators.'],
  ['Personal logs & accountability', 'Each member sees only their own warnings and records. See the public policy.'],
  ['Career Vault', 'Request executive credentials such as an offer letter, subject to tenure rules. See committee benefits.'],
]
export default function Members() {
  return (<><PageHeader eyebrow="Members only" title="Member portal">The original InteractUp site has a members-only portal. It is described here for completeness and is not available on this public concept site.</PageHeader>
    <Section title="Sign-in is not enabled in this prototype">
      <p role="note" className="card max-w-3xl text-slate-300">We do not provide a login form here on purpose: a real portal needs server-side authentication and role-based access, and member records must never be public. Nothing on this page connects to a backend, and no administrator controls exist on any public page.</p>
      <ul className="mt-8 grid gap-4 md:grid-cols-2">{FEATURES.map(([t, d]) => <li key={t} className="card"><h3 className="font-bold">{t}</h3><p className="mt-2 text-slate-300">{d}</p></li>)}</ul>
      <div className="mt-8 flex flex-wrap gap-3"><Link className="btn-ghost" to="/governance">Accountability policy</Link><Link className="btn-ghost" to="/committee">Committee benefits</Link></div>
    </Section></>)
}
