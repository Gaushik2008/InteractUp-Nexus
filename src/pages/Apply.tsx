import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { APPLY, waLink } from '../data/apply'

export default function Apply() {
  return (<>
    <PageHeader eyebrow="Centralised application portal" title="One place to apply">Open registration forms and contact community admins directly. InteractUp states that all student matches are completely free.</PageHeader>
    <section className="section"><div className="container-page"><Reveal>
      <ol className="border-t border-white/25">
        {APPLY.map((p, i) => (
          <li key={p.title} className="grid items-baseline gap-x-6 gap-y-3 border-b border-white/25 py-7 md:grid-cols-[4rem_1.1fr_1fr_auto]">
            <span className="font-mono text-sm text-brand-400">{String(i + 1).padStart(2, '0')}</span>
            <h2 className="!text-2xl !leading-tight">{p.title}</h2>
            <div><p className="text-slate-300">{p.body}</p>{p.note && <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500">{p.note}</p>}</div>
            <div>{p.url
              ? <a className="btn-primary" href={p.url} target="_blank" rel="noopener noreferrer">{p.title.includes('WhatsApp') ? 'Join on WhatsApp →' : 'Apply / Open form →'}</a>
              : <><a className="btn-ghost" href={waLink(p.title)} target="_blank" rel="noopener noreferrer">Ask on WhatsApp →</a><p className="mt-2 font-mono text-[11px] text-slate-500">Form link not yet captured</p></>}</div>
          </li>))}
      </ol>
    </Reveal></div></section>
  </>)
}
