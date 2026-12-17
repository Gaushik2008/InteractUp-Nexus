import { Link } from 'react-router-dom'
import { LINKS } from '../data/links'
import { INITIATIVES, LIVE_PROJECTS } from '../data/initiatives'
import { STATS } from '../data/content'
import Icon from '../components/Icons'
import Reveal from '../components/Reveal'
import { useTitle } from '../hooks'

const AUDIENCES = [
  { to: '/students', icon: 'student', title: 'Students & young professionals', body: 'Free clubs, debates, mock interviews, live projects and internship pathways.' },
  { to: '/colleges', icon: 'college', title: 'Colleges & institutions', body: 'Launch a campus chapter, host immersion programmes, bring live projects to campus.' },
  { to: '/partners', icon: 'partner', title: 'Companies, brands & partners', body: 'Pan-India audits, market research, campus activation and managed competitions.' },
  { to: '/community', icon: 'community', title: 'Community, events & founders', body: 'Startup Launchpad, Mind Nutrients, competitions and the global community.' },
]
const TOOLS = [['/booth', 'mic', '30-second speaker booth', 'Get a topic, speak, see your diagnostic.'], ['/circle-match', 'spark', 'Find your perfect circle', 'Three questions, matched initiatives.'], ['/immersion', 'college', 'Immersion estimator', 'Estimate a New Delhi cohort budget.']]

export default function Home() {
  useTitle('')
  return (<>
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute -top-40 left-1/2 h-[28rem] w-[60rem] -translate-x-1/2 rounded-full bg-brand-500/25 blur-3xl" />
      
      <div aria-hidden className="float absolute bottom-10 left-[6%] hidden h-14 w-14 rounded-full bg-accent-500/30 blur-md lg:block" style={{ animationDelay: '1.5s' }} />
      <div className="container-page relative py-14 sm:py-20 md:py-28 2xl:py-40" style={{ animation: 'rise .95s cubic-bezier(.22,1,.36,1) both' }}>
        <Link to="/booth" className="float absolute right-4 top-1/2 hidden w-64 -translate-y-1/2 lg:right-8 rounded-3xl border border-white/15 bg-white/5 p-5 backdrop-blur-md transition hover:border-brand-400/60 xl:block">
        <span className="icon-box"><Icon name="mic" /></span>
        <p className="mt-3 text-xs uppercase tracking-widest text-accent-400">Try it now</p>
        <p className="mt-1 font-display text-lg font-bold text-white">30-second speaker booth</p>
        <p className="mt-1 text-sm text-slate-300">Get a topic, speak, see your diagnostic.</p>
      </Link>
        <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs text-slate-200"><span className="live-dot h-2 w-2 rounded-full bg-mint-400" aria-hidden />Free global public speaking & leadership community</p>
        <h1 className="gradient-text mt-6 max-w-4xl text-[2.1rem] font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl 2xl:text-[5.5rem]">You don't have to be great to start, but you have to start to be great.</h1>
        <p className="mt-6 max-w-2xl text-base text-slate-300 sm:text-lg 2xl:max-w-3xl 2xl:text-xl">Conquer stage fear, master impromptu speaking and debate, run live industry projects and connect with students, professionals and founders worldwide.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link className="btn-primary" to="/circle-match">Find your circle <Icon name="arrow" className="h-4 w-4" /></Link>
          <a className="btn-ghost" href={LINKS.whatsappCommunity} target="_blank" rel="noreferrer noopener">Join official WhatsApp</a>
          <a className="btn-ghost" href={LINKS.linkedin} target="_blank" rel="noreferrer noopener">Follow on LinkedIn</a>
        </div>
      </div>
    </section>

    <section aria-label="InteractUp at a glance" className="border-y border-white/5 bg-ink-900/60"><div className="container-page py-8">
      <dl className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-6">{STATS.slice(0, 4).map(([a, b]) => <div key={a}><dt className="font-display text-2xl font-extrabold text-white sm:text-3xl">{a}</dt><dd className="text-sm text-slate-400">{b}</dd></div>)}</dl>
      <p className="mt-4 text-xs text-slate-500">Figures are claims made by the organisation, not independently verified.</p></div></section>

    <section className="section"><div className="container-page"><Reveal>
      <p className="eyebrow">Four ways in</p><h2 className="mt-2 text-3xl font-bold">Start where you belong</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">{AUDIENCES.map(a => (
        <Link key={a.to} to={a.to} className="card group"><span className="icon-box"><Icon name={a.icon} /></span>
          <h3 className="mt-4 text-xl font-bold">{a.title}</h3><p className="mt-2 text-slate-300">{a.body}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-400">Explore <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" /></span></Link>))}</div></Reveal></div></section>

    <section className="section border-y border-white/5 bg-ink-900/70"><div className="container-page"><Reveal>
      <p className="eyebrow">13 specialised ecosystems</p><h2 className="mt-2 text-3xl font-bold">Everything under one roof</h2>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{INITIATIVES.map(i => <li key={i.name} className="card card-hover !p-5"><p className="text-xs text-accent-400">{i.tagline}</p><h3 className="mt-1 font-bold">{i.name}</h3></li>)}</ul>
      <Link to="/initiatives" className="btn-ghost mt-8">Read what each one does</Link></Reveal></div></section>

    <section className="section"><div className="container-page"><Reveal>
      <p className="eyebrow">Live projects</p><h2 className="mt-2 text-3xl font-bold">Real execution, across Indian cities</h2>
      <p className="mt-3 max-w-2xl text-slate-300">Vetted student cohorts run structured on-ground assignments across Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata and Tier-2/3 hubs.</p>
      <div className="mt-6 flex flex-wrap gap-2">{LIVE_PROJECTS.map(p => <span key={p.name} className="rounded-full border border-white/15 px-3 py-1.5 text-sm">{p.name}</span>)}</div>
      <Link to="/partners" className="btn-primary mt-8">Partner with us</Link></Reveal></div></section>

    <section className="section border-t border-white/5 bg-ink-900/70"><div className="container-page"><Reveal>
      <p className="eyebrow">Try it now</p><h2 className="mt-2 text-3xl font-bold">Interactive experiences</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">{TOOLS.map(([to, ic, t, d]) => <Link key={to} to={to} className="card"><span className="icon-box"><Icon name={ic} /></span><h3 className="mt-4 text-lg font-bold">{t}</h3><p className="mt-2 text-slate-300">{d}</p></Link>)}</div></Reveal></div></section>

    <section className="section"><div className="container-page"><div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-600/40 to-accent-500/20 p-8 text-center md:p-14">
      <h2 className="text-3xl font-extrabold md:text-4xl">Don't just watch. Jump in!</h2>
      <p className="mx-auto mt-3 max-w-xl text-slate-200">Join the community, bring InteractUp to your campus, or collaborate on a live project.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3"><a className="btn-primary" href={LINKS.whatsappCommunity} target="_blank" rel="noreferrer noopener">Join the community</a><Link className="btn-ghost" to="/contact">Collaborate with us</Link></div></div></div></section>
  </>)
}
