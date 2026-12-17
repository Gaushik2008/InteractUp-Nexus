import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { LINKS } from '../lib/links'
import { Button } from './ui'

const NAV = [
  { to: '/programs', label: 'Programs' },
  { to: '/partners', label: 'Partners' },
  { to: '/immersion', label: 'Immersion' },
  { to: '/booth', label: 'Speaker Booth' },
  { to: '/arena', label: 'Streak & Circle' },
  { to: '/updates', label: 'Updates' },
  { to: '/committee', label: 'Core Committee' },
  { to: '/launchpad', label: 'Launchpad' },
  { to: '/contact', label: 'Contact' },
]

export function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()
  useEffect(() => {
    setOpen(false)
    // HashRouter owns the URL hash, so in-page anchors travel as `/route#section` and are scrolled to here.
    const id = hash.replace('#', '')
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60)
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return (
    <>
      <a href="#main" className="absolute -left-[999px] z-[200] rounded-lg bg-mint px-4 py-2 font-bold text-[#04110d] focus:left-3 focus:top-2">Skip to content</a>
      <header className="sticky top-0 z-50 border-b border-line bg-ink/75 backdrop-blur-xl">
        <div className="mx-auto flex h-[70px] max-w-[1180px] items-center justify-between gap-4 px-6">
          <Link to="/" className="flex items-center gap-2.5 font-[var(--font-display)] text-lg font-extrabold" aria-label="InteractUp Nexus home">
            <span className="grad-bg grid h-9 w-9 place-items-center rounded-xl shadow-lg shadow-violet/40" aria-hidden>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"><path d="M7 4v8a5 5 0 0 0 10 0V4" /></svg>
            </span>
            <span className="leading-none">InteractUp<small className="block text-[.6rem] font-semibold uppercase tracking-[.2em] text-mint">Nexus</small></span>
          </Link>
          <nav aria-label="Primary" className={`${open ? 'translate-x-0 visible' : 'invisible translate-x-full xl:visible'} fixed inset-x-0 bottom-0 top-[70px] overflow-auto bg-ink/98 p-6 transition-transform xl:static xl:translate-x-0 xl:overflow-visible xl:bg-transparent xl:p-0`}>
            <ul className="flex flex-col gap-1 xl:flex-row xl:items-center">
              {NAV.map((n) => (
                <li key={n.to}><NavLink to={n.to} className={({ isActive }) => `block whitespace-nowrap rounded-xl px-3 py-3 text-[.9rem] font-medium transition xl:py-2 ${isActive ? 'bg-white/10 text-fg' : 'text-muted hover:bg-white/5 hover:text-fg'}`}>{n.label}</NavLink></li>
              ))}
              <li className="mt-3 xl:hidden"><Button href={LINKS.whatsappCommunity} variant="wa" className="w-full">Join WhatsApp community</Button></li>
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/member" className="hidden rounded-full border border-line-2 px-4 py-2 text-sm font-semibold text-muted hover:text-fg sm:block">Team login</Link>
            <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-xl border border-line-2 xl:hidden">
              <span className="text-xl">{open ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>
      </header>
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line bg-ink-2 pb-8 pt-16">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-[var(--font-display)] text-xl font-extrabold">InteractUp <span className="text-mint">Nexus</span></p>
            <p className="mt-3 max-w-sm text-sm text-muted">A free public speaking and leadership community for students, working professionals and founders. This site is a hackathon reimagination prototype, not the official InteractUp website.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button href={LINKS.whatsappCommunity} variant="wa" className="!px-4 !py-2 text-sm">WhatsApp</Button>
              <Button href={LINKS.linkedin} variant="ghost" className="!px-4 !py-2 text-sm">LinkedIn</Button>
              <Button href={LINKS.instagram} variant="ghost" className="!px-4 !py-2 text-sm">Instagram</Button>
            </div>
          </div>
          <FootCol title="Explore" links={[['/programs', 'All 13 programs'], ['/booth', '30-second Speaker Booth'], ['/arena', 'Streak Arena & Circle quiz'], ['/updates', 'Announcements & gallery']]} />
          <FootCol title="Partner" links={[['/partners', 'Colleges & chapters'], ['/partners#projects', 'Live projects'], ['/immersion', 'University Immersion'], ['/launchpad', 'Startup Launchpad']]} />
          <FootCol title="Join" links={[['/contact', 'FAQ & applications'], ['/committee', 'National Core Committee'], ['/member', 'Member portal (gated)'], ['/contact#apply', 'Application hub']]} />
        </div>
        <div className="mt-12 grid gap-1.5 border-t border-line pt-6 text-xs text-faint">
          <p>Figures such as “6,000+ members” and “45+ campuses” are claims made by InteractUp and have not been independently verified.</p>
          <p>Official source: <a className="underline" href={LINKS.officialSite} target="_blank" rel="noopener noreferrer">interactup.in</a>. Built for the InteractUp Nexus National Hackathon, Round 1.</p>
        </div>
      </div>
    </footer>
  )
}

function FootCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="mb-3.5 text-xs font-bold uppercase tracking-[.14em]">{title}</h4>
      <ul className="grid gap-2.5">{links.map(([to, l]) => <li key={l}><Link className="text-sm text-muted hover:text-mint" to={to}>{l}</Link></li>)}</ul>
    </div>
  )
}
