import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { LINKS } from '../data/links'
import { INITIATIVES, LIVE_PROJECTS } from '../data/initiatives'
import { STATS } from '../data/content'
import { COMPETITIONS } from '../data/competitions'
import Reveal from '../components/Reveal'
import { useTitle } from '../hooks'

const AUDIENCES = [
  { to: '/students', title: 'Students & young professionals', body: 'Free clubs, debates, mock interviews, live projects and internship pathways.' },
  { to: '/colleges', title: 'Colleges & institutions', body: 'Launch a campus chapter, host immersion programmes, bring live projects to campus.' },
  { to: '/partners', title: 'Companies, brands & partners', body: 'Pan-India audits, market research, campus activation and managed competitions.' },
  { to: '/community', title: 'Community, events & founders', body: 'Startup Launchpad, Mind Nutrients, competitions and the global community.' },
]
const TOOLS = [
  ['/booth', '30-second speaker booth', 'Get a topic, speak, see your diagnostic.'],
  ['/circle-match', 'Find your perfect circle', 'Three questions, matched initiatives.'],
  ['/immersion', 'Immersion estimator', 'Estimate a New Delhi cohort budget.'],
]

/** The 30-second booth is InteractUp's signature: the hero is its stage clock. */
function StageTimer() {
  const [s, setS] = useState(30)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setS(v => (v <= 0 ? 30 : v - 1)), 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <Link to="/booth" aria-label="Take the stage: open the 30-second speaker booth" className="group block border-2 border-slate-100 bg-ink-900 p-5 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-hard">
      <div aria-hidden>
        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-slate-300">
          <span className="inline-flex items-center gap-2"><span className="live-dot h-2.5 w-2.5 rounded-full bg-brand-500" />Stage clock</span><span>30 sec</span>
        </div>
        <p className={`mt-4 font-mono text-[clamp(4.2rem,9vw,6.5rem)] font-bold leading-none tabular-nums ${s === 0 ? 'text-accent-400' : 'text-brand-500'}`}>{s === 0 ? 'TIME' : `00:${String(s).padStart(2, '0')}`}</p>
        <div className="mt-4 h-1.5 w-full bg-white/10"><div className="h-full bg-accent-400" style={{ width: `${(s / 30) * 100}%`, transition: s === 30 ? 'none' : 'width 1s linear' }} /></div>
      </div>
      <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-slate-100">Take the stage <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span></p>
    </Link>
  )
}

export default function Home() {
  useTitle('')
  const names = INITIATIVES.map(i => i.name)
  return (<>
    <section className="relative border-b border-white/15">
      <div className="container-page grid gap-10 py-12 sm:py-16 md:py-24 2xl:py-36 lg:grid-cols-[1.55fr_.7fr] lg:items-end" style={{ animation: 'rise .95s cubic-bezier(.22,1,.36,1) both' }}>
        <div>
          <p className="eyebrow">Free global public speaking &amp; leadership community</p>
          <h1 className="mt-5 text-[clamp(2.5rem,6.4vw,5.4rem)]">You don't have to be great to <span className="mark">start</span>, but you have to <span className="mark">start</span> to be great.</h1>
          <p className="mt-7 max-w-xl text-lg text-slate-300">Conquer stage fear, master impromptu speaking and debate, run live industry projects and connect with students, professionals and founders worldwide.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn-primary" to="/circle-match">Find your circle →</Link>
            <a className="btn-ghost" href={LINKS.whatsappCommunity} target="_blank" rel="noreferrer noopener">Join official WhatsApp</a>
            <a className="btn-ghost" href={LINKS.linkedin} target="_blank" rel="noreferrer noopener">Follow on LinkedIn</a>
          </div>
        </div>
        <StageTimer />
      </div>
      <div className="marquee overflow-hidden border-t border-white/15 bg-brand-500 py-3 text-ink-950" aria-label="InteractUp's 13 initiatives">
        <div className="marquee__track" aria-hidden>
          {[0, 1].map(k => <ul key={k} className="flex shrink-0 items-center">{names.map(n => <li key={n} className="cond whitespace-nowrap px-5 text-xl">{n}<span className="pl-10 font-mono text-base">/</span></li>)}</ul>)}
        </div>
        <ul className="sr-only">{names.map(n => <li key={n}>{n}</li>)}</ul>
      </div>
    </section>

    <section aria-label="InteractUp at a glance" className="border-b border-white/15"><div className="container-page py-8">
      <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">{STATS.slice(0, 4).map(([a, b]) => <div key={a} className="border-l-2 border-accent-400 pl-4"><dt className="cond break-words text-3xl text-slate-100 md:text-4xl">{a}</dt><dd className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-slate-400">{b}</dd></div>)}</dl>
      <p className="mt-5 font-mono text-xs text-slate-500">Figures are claims made by the organisation, not independently verified.</p></div></section>

    <section className="section"><div className="container-page"><Reveal>
      <p className="eyebrow eyebrow-n">Four ways in</p><h2 className="mt-3 text-[clamp(2rem,4.6vw,3.6rem)]">Start where you belong</h2>
      <ol className="mt-10 border-t border-white/25">{AUDIENCES.map((a, i) => (
        <li key={a.to}><Link to={a.to} className="group grid grid-cols-[2.5rem_1fr_2rem] items-baseline gap-x-4 gap-y-2 border-b border-white/25 px-2 py-7 transition-colors duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:bg-accent-400 hover:text-ink-950 md:grid-cols-[5rem_1.15fr_1fr_3rem] md:px-4">
          <span className="font-mono text-sm text-brand-400 group-hover:text-ink-950">0{i + 1}</span>
          <h3 className="cond text-[clamp(1.6rem,3.2vw,2.6rem)] !text-inherit group-hover:!text-ink-950">{a.title}</h3>
          <p className="col-span-2 col-start-2 row-start-2 text-slate-300 transition-colors duration-500 group-hover:text-ink-950 md:col-span-1 md:col-start-auto md:row-start-auto">{a.body}</p>
          <span aria-hidden className="col-start-3 row-start-1 text-2xl transition-transform duration-500 group-hover:translate-x-1 md:col-start-auto md:row-start-auto">→</span></Link></li>))}</ol></Reveal></div></section>

    <section className="section"><div className="container-page"><Reveal>
      <p className="eyebrow eyebrow-n">On now</p><h2 className="mt-3 text-[clamp(2rem,4.6vw,3.6rem)]">Don't just watch. Compete.</h2>
      <ul className="mt-10 border-t border-white/25">{COMPETITIONS.slice(0, 5).map(c => (
        <li key={c.id}><Link to="/competitions" className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-white/25 px-2 py-5 transition-colors duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:bg-accent-400 hover:text-ink-950 md:px-4">
          <h3 className="text-lg !text-inherit group-hover:!text-ink-950 md:text-xl">{c.title}</h3>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-brand-400 group-hover:text-ink-950">{c.kind} →</span></Link></li>))}</ul>
      <Link to="/competitions" className="btn-ghost mt-8">See all competitions</Link></Reveal></div></section>

    <section className="section border-y border-white/15 bg-ink-900"><div className="container-page"><Reveal>
      <p className="eyebrow eyebrow-n">13 specialised ecosystems</p><h2 className="mt-3 text-[clamp(2rem,4.6vw,3.6rem)]">Everything under one roof</h2>
      <ol className="mt-10 grid gap-x-12 md:grid-cols-2">{INITIATIVES.map((i, n) => <li key={i.name} className="flex items-baseline gap-4 border-b border-white/15 py-4"><span className="w-7 shrink-0 font-mono text-xs text-brand-400">{String(n + 1).padStart(2, '0')}</span><div><h3 className="text-lg">{i.name}</h3><p className="mt-0.5 font-mono text-xs uppercase tracking-[0.12em] text-slate-400">{i.tagline}</p></div></li>)}</ol>
      <Link to="/initiatives" className="btn-ghost mt-10">Read what each one does</Link></Reveal></div></section>

    <section className="section"><div className="container-page"><Reveal>
      <p className="eyebrow eyebrow-n">Live projects</p><h2 className="mt-3 text-[clamp(2rem,4.6vw,3.6rem)]">Real execution, across Indian cities</h2>
      <p className="mt-5 max-w-2xl text-lg text-slate-300">Vetted student cohorts run structured on-ground assignments across Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata and Tier-2/3 hubs.</p>
      <ul className="mt-8 flex flex-wrap gap-2">{LIVE_PROJECTS.map(p => <li key={p.name} className="border border-slate-300/40 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.08em]">{p.name}</li>)}</ul>
      <Link to="/partners" className="btn-primary mt-10">Partner with us →</Link></Reveal></div></section>

    <section className="section border-t border-white/15"><div className="container-page"><Reveal>
      <p className="eyebrow eyebrow-n">Try it now</p><h2 className="mt-3 text-[clamp(2rem,4.6vw,3.6rem)]">Interactive experiences</h2>
      <div className="mt-10 grid gap-8 md:grid-cols-3">{TOOLS.map(([to, t, d], n) => (
        <Link key={to} to={to} className="group relative block bg-paper p-6 text-ink-950 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-hard">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-950/60">Admit one · No. {String(n + 1).padStart(2, '0')}</p>
          <h3 className="cond mt-6 text-3xl !text-ink-950">{t}</h3>
          <p className="mt-3 text-ink-950/75">{d}</p>
          <div className="relative my-6 border-t-2 border-dashed border-ink-950/35"><span aria-hidden className="absolute -left-8 -top-2.5 h-5 w-5 rounded-full bg-ink-950" /><span aria-hidden className="absolute -right-8 -top-2.5 h-5 w-5 rounded-full bg-ink-950" /></div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">Open <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span></p></Link>))}</div></Reveal></div></section>

    <section className="bg-brand-500 text-ink-950"><div className="container-page py-16 md:py-24">
      <h2 className="cond text-[clamp(3rem,9.5vw,8.5rem)] !text-ink-950">Don't just watch. Jump in!</h2>
      <p className="mt-6 max-w-xl text-lg font-medium">Join the community, bring InteractUp to your campus, or collaborate on a live project.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a className="inline-flex min-h-[44px] items-center border-2 border-ink-950 bg-ink-950 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-paper transition-colors duration-300 hover:bg-transparent hover:text-ink-950" href={LINKS.whatsappCommunity} target="_blank" rel="noreferrer noopener">Join the community</a>
        <Link className="inline-flex min-h-[44px] items-center border-2 border-ink-950 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-300 hover:bg-ink-950 hover:text-paper" to="/contact">Collaborate with us</Link>
      </div></div></section>
  </>)
}
