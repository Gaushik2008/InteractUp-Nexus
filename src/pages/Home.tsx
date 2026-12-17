import { Link } from 'react-router-dom'
import { LINKS } from '../data/links'
import { INITIATIVES } from '../data/initiatives'

const AUDIENCES = [
  { to: '/students', title: 'Students & young professionals', body: 'Free clubs, debates, mock interviews, live projects and internship pathways.' },
  { to: '/colleges', title: 'Colleges & institutions', body: 'Launch a campus chapter, host immersion programmes, bring live projects to campus.' },
  { to: '/partners', title: 'Companies, brands & partners', body: 'Pan-India audits, market research, campus activation and managed competitions.' },
  { to: '/community', title: 'Community, events & founders', body: 'Competitions, Startup Launchpad, Mind Nutrients and the global community.' },
]

export default function Home() {
  return (
    <>
      <section className="section relative overflow-hidden">
        <div aria-hidden className="absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="container-page relative">
          <p className="eyebrow">Global & Pan-India ecosystem · claimed 6,000+ members · 45+ campuses</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">You don't have to be great to start, but you have to start to be great.</h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">A free public speaking and leadership community for students across every discipline, working professionals and founders: conquer stage fear, master impromptu speaking and debate, run live industry projects, and connect worldwide.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn-primary" href={LINKS.whatsappCommunity} target="_blank" rel="noreferrer noopener">Join official WhatsApp</a>
            <a className="btn-ghost" href={LINKS.linkedin} target="_blank" rel="noreferrer noopener">Follow on LinkedIn</a>
          </div>
        </div>
      </section>
      <section className="section pt-0"><div className="container-page">
        <h2 className="text-2xl font-bold md:text-3xl">Start where you belong</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {AUDIENCES.map(a => (
            <Link key={a.to} to={a.to} className="card group transition hover:border-brand-400/60">
              <h3 className="text-xl font-bold">{a.title}</h3><p className="mt-2 text-slate-300">{a.body}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-brand-400 group-hover:translate-x-1 transition">Explore →</span>
            </Link>))}
        </div>
      </div></section>
      <section className="section bg-ink-900"><div className="container-page">
        <p className="eyebrow">13 specialised ecosystems</p>
        <h2 className="mt-2 text-3xl font-bold">Everything under one roof</h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {INITIATIVES.slice(0, 6).map(i => <li key={i.name} className="card"><p className="text-xs text-accent-400">{i.tagline}</p><h3 className="mt-1 font-bold">{i.name}</h3></li>)}
        </ul>
        <Link to="/initiatives" className="btn-ghost mt-6">See all 13 initiatives</Link>
      </div></section>
    </>
  )
}
