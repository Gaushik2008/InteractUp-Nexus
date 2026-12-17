import { Link, NavLink, Outlet } from 'react-router-dom'
import { useState } from 'react'
import { LINKS } from '../data/links'

export const NAV = [
  { to: '/students', label: 'Students' },
  { to: '/colleges', label: 'Colleges' },
  { to: '/partners', label: 'Partners' },
  { to: '/community', label: 'Community' },
  { to: '/initiatives', label: 'Initiatives' },
  { to: '/immersion', label: 'Immersion' },
  { to: '/tools', label: 'Tools' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/committee', label: 'Committee' },
  { to: '/impact', label: 'Impact' },
  { to: '/contact', label: 'Contact' },
  { to: '/faq', label: 'FAQ' },
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:text-black focus:p-2">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-950/85 backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between">
          <Link to="/" className="font-display text-lg font-extrabold tracking-tight text-white">INTERACT<span className="text-accent-400">UP</span></Link>
          <nav aria-label="Primary" className="hidden xl:flex gap-4 text-sm">
            {NAV.map(n => <NavLink key={n.to} to={n.to} className={({isActive}) => isActive ? 'text-white' : 'text-slate-400 hover:text-white'}>{n.label}</NavLink>)}
          </nav>
          <div className="flex items-center gap-3">
            <a className="btn-primary hidden sm:inline-flex" href={LINKS.whatsappCommunity} target="_blank" rel="noreferrer noopener">Join community</a>
            <button className="xl:hidden btn-ghost" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>Menu</button>
          </div>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="xl:hidden container-page flex flex-col gap-1 pb-4">
            {NAV.map(n => <NavLink key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-slate-200 hover:bg-white/10">{n.label}</NavLink>)}
          </nav>
        )}
      </header>
      <main id="main" className="flex-1"><Outlet /></main>
      <footer className="border-t border-white/10 py-10 text-sm text-slate-400">
        <div className="container-page grid gap-6 md:grid-cols-3">
          <div><p className="font-display font-bold text-white">INTERACTUP</p><p className="mt-2">Hackathon concept reimagining interactup.in. Not the official website. Statistics shown are claims made by the organisation.</p></div>
          <div className="flex flex-col gap-1">{NAV.map(n => <Link key={n.to} to={n.to} className="hover:text-white">{n.label}</Link>)}</div>
          <div className="flex flex-col gap-1">
            <a className="hover:text-white" href={LINKS.whatsappContact} target="_blank" rel="noreferrer noopener">WhatsApp</a>
            <a className="hover:text-white" href={LINKS.linkedin} target="_blank" rel="noreferrer noopener">LinkedIn</a>
            <a className="hover:text-white" href={LINKS.instagram} target="_blank" rel="noreferrer noopener">Instagram</a>
            <a className="hover:text-white" href={LINKS.officialSite} target="_blank" rel="noreferrer noopener">Official site</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
