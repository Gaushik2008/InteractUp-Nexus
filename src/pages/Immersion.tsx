import { useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import Ext from '../components/Ext'
import * as D from '../data/immersion'

const inr = (n: number) => '₹' + n.toLocaleString('en-IN')
const Pills = ({ items }: { items: string[] }) => <ul className="flex flex-wrap gap-2">{items.map(i => <li key={i} className="rounded-full border border-white/15 px-3 py-1 text-sm text-slate-200">{i}</li>)}</ul>
const Pairs = ({ items }: { items: string[][] }) => <div className="grid gap-4 md:grid-cols-2">{items.map(([t, d]) => <article key={t} className="card"><h3 className="font-bold">{t}</h3><p className="mt-2 text-slate-300">{d}</p></article>)}</div>

function Estimator() {
  const [students, setStudents] = useState(20)
  const [days, setDays] = useState(2)
  const perStudent = D.RATE_PER_STUDENT_DAY * days
  const total = useMemo(() => perStudent * students, [perStudent, students])
  return (
    <div className="card max-w-2xl">
      <label className="block text-sm font-semibold text-white" htmlFor="cohort">Cohort size: {students} students</label>
      <input id="cohort" type="range" min={20} max={200} step={5} value={students} onChange={e => setStudents(+e.target.value)} className="mt-2 w-full accent-brand-500" />
      <fieldset className="mt-6"><legend className="text-sm font-semibold text-white">Immersion duration</legend>
        <div className="mt-2 flex gap-2">{[2, 4, 7].map(d => <button key={d} type="button" aria-pressed={days === d} onClick={() => setDays(d)} className={days === d ? 'btn-primary' : 'btn-ghost'}>{d} days</button>)}</div>
      </fieldset>
      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
        <div><dt className="text-sm text-slate-400">Starting rate per student</dt><dd className="font-display text-2xl font-bold text-white">{inr(perStudent)}</dd></div>
        <div><dt className="text-sm text-slate-400">Estimated cohort total (starting)</dt><dd className="font-display text-2xl font-bold text-accent-400" aria-live="polite">{inr(total)}</dd></div>
      </dl>
      <p className="mt-4 text-sm text-slate-400">Final institutional quotes scale with accommodation tier, custom technical workshops, and extended Delhi/NCR industry visits. This is an indicative calculation of the organisation's stated starting rate, not a quote.</p>
    </div>
  )
}

function ProposalForm() {
  const [f, setF] = useState({ org: '', coord: '', email: '', phone: '', size: '', month: '' })
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value })
  const msg = `University Immersion proposal request%0AUniversity/College: ${encodeURIComponent(f.org)}%0ACoordinator: ${encodeURIComponent(f.coord)}%0AEmail: ${encodeURIComponent(f.email)}%0APhone: ${encodeURIComponent(f.phone)}%0ACohort size: ${encodeURIComponent(f.size)}%0APreferred month: ${encodeURIComponent(f.month)}`
  const fields: [keyof typeof f, string, string][] = [['org', 'University / College name', 'text'], ['coord', 'Faculty / Coordinator', 'text'], ['email', 'Official email', 'email'], ['phone', 'Phone / WhatsApp number', 'tel'], ['size', 'Cohort size', 'number'], ['month', 'Preferred month', 'text']]
  return (
    <form className="card max-w-2xl" onSubmit={e => { e.preventDefault(); window.open(`${D.WA_BASE}&text=${msg}`, '_blank', 'noopener') }}>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map(([k, label, type]) => <div key={k}><label htmlFor={k} className="text-sm font-semibold text-white">{label}</label><input id={k} type={type} required value={f[k]} onChange={set(k)} className="mt-1 w-full rounded-lg border border-white/15 bg-ink-900 px-3 py-2 text-white" /></div>)}
      </div>
      <button className="btn-primary mt-6" type="submit">Continue to WhatsApp</button>
      <p className="mt-3 text-sm text-slate-400">Nothing is stored on this site. Your details are placed in a pre-filled WhatsApp message that you send yourself.</p>
    </form>
  )
}

export default function Immersion() {
  return (<>
    <PageHeader eyebrow="Institutional experiential learning · New Delhi" title="Where academic theory meets real-world execution.">InteractUp partners with universities and colleges to deliver customizable, multi-day immersion programmes in New Delhi, combining live market challenges, strategic mind games, and structured behavioural observation.</PageHeader>
    <section className="container-page py-8"><dl className="grid grid-cols-2 gap-4 md:grid-cols-4">{D.FACTS.map(([a, b]) => <div key={a} className="card"><dt className="text-xs text-slate-400">{a}</dt><dd className="mt-1 font-bold text-white">{b}</dd></div>)}</dl>
      <div className="mt-6 flex gap-3"><a className="btn-primary" href="#proposal">Request proposal</a><a className="btn-ghost" href="#investment">Estimate investment</a></div></section>
    <Section eyebrow="01 — Pedagogical architecture" title="Designed for Deans, IQAC & Placement Cells">
      <ol className="grid gap-4 md:grid-cols-4">{D.CYCLE.map(([t, d], i) => <li key={t} className="card"><span className="font-display text-accent-400">0{i + 1}</span><h3 className="mt-1 font-bold">{t}</h3><p className="mt-2 text-sm text-slate-300">{d}</p></li>)}</ol>
      <h3 className="mt-10 text-lg font-bold">Core competencies & technical capabilities</h3><p className="mb-3 text-sm text-slate-400">Calibrated for Management, Engineering, Law & Liberal Arts cohorts</p><Pills items={D.COMPETENCIES} />
    </Section>
    <Section alt eyebrow="02 — Workshops & performance arenas" title="High-accountability stages"><Pairs items={D.WORKSHOPS} />
      <h3 className="mt-10 text-lg font-bold">Individual tracking & InteractUp Credits</h3><p className="my-3 max-w-3xl text-slate-300">Participants are observed across behavioural dimensions beyond classroom exams. Performance across every round earns InteractUp Credits, an exclusive fictional currency driving strategic resource allocation, accountability, and final honours.</p><Pills items={D.ASSESSMENT} />
    </Section>
    <Section eyebrow="03 — Flagship field simulation" title="The Real Delhi Market Challenge">
      <p className="mb-4 max-w-3xl text-slate-300">Teams receive a starting seed amount and are challenged to multiply its value through real-world tasks in a live market environment, applying unit economics, customer discovery, technical problem-solving, and live negotiation.</p><Pills items={D.MARKET_SKILLS} />
      <p className="mt-8 card text-sm text-slate-400">Curated mind games & applied arenas (10, across Strategy & Logic, Technical & Market, Leadership & Ethics) and Delhi landmarks (+7 more destinations): individual names were not available in the content retrieved. Pending confirmation with the organisers.</p>
    </Section>
    <Section alt eyebrow="04 — Evenings & beyond" title="Live music, finale and post-immersion pathways"><Pairs items={D.EVENINGS} /><div className="mt-4"><Pairs items={D.POST} /><p className="mt-3 text-sm text-slate-400">Subject to respective event eligibility & selection.</p></div></Section>
    <Section eyebrow="05 — Modular schedule" title="Flexible & extendable programme structure"><p className="max-w-3xl text-slate-300">Start with the signature 2-day core or extend up to 7 days with industry visits, technical sprints, and deeper Delhi circuits. Day-by-day itinerary detail: pending confirmation with the organisers.</p></Section>
    <Section alt eyebrow="06 — Institutional investment" title="Cohort budget estimator"><div id="investment"><Estimator /></div>
      <div className="mt-10 grid gap-8 md:grid-cols-2"><div><h3 className="font-bold">All-inclusive programme coverage</h3><ul className="mt-3 list-disc space-y-1 pl-5 text-slate-300">{D.COVERAGE.map(c => <li key={c}>{c}</li>)}</ul></div>
        <div><h3 className="font-bold">Institutional & student learning outcomes</h3><ol className="mt-3 list-decimal space-y-1 pl-5 text-slate-300">{D.OUTCOMES.map(c => <li key={c}>{c}</li>)}</ol></div></div>
    </Section>
    <Section eyebrow="For institutions" title="Request university proposal"><div id="proposal"><ProposalForm /></div><div className="mt-6"><Ext kind="ghost" href="https://interactup.in/immersion.html">View official immersion page</Ext></div></Section>
  </>)
}
