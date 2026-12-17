import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { LINKS } from '../data/links'
import { ScrollToTop } from '../hooks'

export const NAV = [
  { to: '/students', label: 'Students' }, { to: '/colleges', label: 'Colleges' }, { to: '/partners', label: 'Partners' },
  { to: '/community', label: 'Community' }, { to: '/initiatives', label: 'Initiatives' }, { to: '/competitions', label: 'Competitions' },
  { to: '/immersion', label: 'Immersion' }, { to: '/tools', label: 'Tools' }, { to: '/impact', label: 'Impact' }, { to: '/apply', label: 'Apply' },
  { to: '/gallery', label: 'Gallery' }, { to: '/committee', label: 'Committee' }, { to: '/faq', label: 'FAQ' }, { to: '/contact', label: 'Contact' },
]
const PRIMARY_COUNT = 10 // desktop bar shows the first 10; the rest live in the menu and footer
const link = ({ isActive }: { isActive: boolean }) => `relative py-1 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:bg-accent-400 after:transition-transform after:duration-500 after:ease-[cubic-bezier(.22,1,.36,1)] ${isActive ? 'text-slate-100 after:scale-x-100' : 'text-slate-400 after:scale-x-0 hover:text-slate-100 hover:after:scale-x-50'}`

export default function Layout() {
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => setOpen(false), [loc.pathname])
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [])
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:p-2 focus:text-black">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-white/20 bg-ink-950">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link to="/" aria-label="InteractUp Nexus home" className="flex items-center gap-2.5"><span aria-hidden className="h-3.5 w-3.5 rounded-full bg-brand-500" /><span className="cond text-2xl !text-slate-100">Interact<span className="text-accent-400">Up</span></span></Link>
          <nav aria-label="Primary" className="hidden items-center gap-4 xl:flex">{NAV.slice(0, PRIMARY_COUNT).map(n => <NavLink key={n.to} to={n.to} className={link}>{n.label}</NavLink>)}</nav>
          <div className="flex items-center gap-2">
            <a className="btn-primary hidden sm:inline-flex" href={LINKS.whatsappCommunity} target="_blank" rel="noreferrer noopener">Join us</a>
            <button className="btn-ghost xl:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
          </div>
        </div>
        {open && (<nav id="mobile-nav" aria-label="Mobile" className="menu-in container-page grid max-h-[75vh] grid-cols-2 gap-1 overflow-auto pb-4 xl:hidden">
          {NAV.map(n => <NavLink key={n.to} to={n.to} className={({ isActive }) => `rounded-lg px-3 py-3 transition-colors duration-300 ${isActive ? 'bg-white/10 text-white' : 'text-slate-200 hover:bg-white/10'}`}>{n.label}</NavLink>)}
          <a className="btn-primary col-span-2 mt-2" href={LINKS.whatsappCommunity} target="_blank" rel="noreferrer noopener">Join community</a>
        </nav>)}
      </header>
      <main id="main" className="flex-1"><Outlet /></main>
      <footer className="border-t border-white/20 bg-ink-900 pt-12 text-sm text-slate-400">
        <div className="container-page grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1"><p className="cond text-3xl !text-slate-100">Interact<span className="text-accent-400">Up</span> <span className="font-mono text-xs tracking-[0.2em] text-slate-400">NEXUS</span></p><p className="mt-3 max-w-md">A hackathon concept reimagining interactup.in for the InteractUp Nexus challenge. This is not the official website. Statistics are claims made by the organisation; prototype tools run in your browser only.</p></div>
          <div><p className="font-semibold text-white">Explore</p><ul className="mt-3 grid gap-1.5">{NAV.slice(0, 6).map(n => <li key={n.to}><Link to={n.to} className="hover:text-white">{n.label}</Link></li>)}</ul></div>
          <div><p className="font-semibold text-white">More</p><ul className="mt-3 grid gap-1.5">{NAV.slice(PRIMARY_COUNT).map(n => <li key={n.to}><Link to={n.to} className="hover:text-white">{n.label}</Link></li>)}</ul></div>
          <div><p className="font-semibold text-white">Connect</p><ul className="mt-3 grid gap-1.5">
            <li><a className="hover:text-white" href={LINKS.whatsappContact} target="_blank" rel="noreferrer noopener">WhatsApp</a></li>
            <li><a className="hover:text-white" href={LINKS.linkedin} target="_blank" rel="noreferrer noopener">LinkedIn</a></li>
            <li><a className="hover:text-white" href={LINKS.instagram} target="_blank" rel="noreferrer noopener">Instagram</a></li>
            <li><a className="hover:text-white" href={LINKS.officialSite} target="_blank" rel="noreferrer noopener">Official site</a></li>
            <li><Link className="hover:text-white" to="/governance">Accountability policy</Link></li>
            <li><Link className="hover:text-white" to="/members">Member portal</Link></li></ul></div>
        </div>
      <p aria-hidden className="cond outline-word mt-12 select-none overflow-hidden whitespace-nowrap text-center text-[clamp(3rem,13vw,12rem)] leading-[.8]">Interactup</p>
      </footer>
    </div>
  )
}
