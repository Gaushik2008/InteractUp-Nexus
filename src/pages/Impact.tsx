import PageHeader from '../components/PageHeader'
import { STATS } from '../data/content'
export default function Impact() {
  return (<><PageHeader eyebrow="Institutional impact & brand report" title="National impact & brand legacy">Pan-India ecosystem across 6,000+ members and 45+ campuses (figures claimed by the organisation; an older announcement cites 5,000 members, May 2026).</PageHeader>
    <section className="section"><div className="container-page"><dl className="grid grid-cols-2 gap-4 md:grid-cols-4">{STATS.map(([a, b]) => <div key={a} className="card"><dt className="font-display text-xl font-extrabold text-white">{a}</dt><dd className="mt-1 text-sm text-slate-400">{b}</dd></div>)}</dl><p className="card mt-6 text-sm text-slate-400">The full audited impact report content was not available to us and is pending from the organisers. No additional figures are shown.</p></div></section></>)
}
