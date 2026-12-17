import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { LINKS } from '../data/links'
import { ScrollToTop } from '../hooks'
import Icon from '../components/Icons'

export const NAV_GROUPS = [
  { title: 'For you', items: [
    { to: '/students', label: 'Students', hint: 'Clubs, projects, careers' },
    { to: '/colleges', label: 'Colleges', hint: 'Campus chapters & benefits' },
    { to: '/partners', label: 'Partners', hint: 'Audits, research, activation' },
    { to: '/community', label: 'Community', hint: 'Startups, Mind Nutrients' } ] },
  { title: 'Explore', items: [
    { to: '/initiatives', label: 'Initiatives', hint: 'All 13 ecosystems' },
    { to: '/immersion', label: 'Immersion', hint: 'New Delhi programme' },
    { to: '/tools', label: 'Tools', hint: 'Booth, quiz, streaks' },
    { to: '/gallery', label: 'Gallery', hint: 'Live experience archive' } ] },
  { title: 'About', items: [
    { to: '/committee', label: 'Committee', hint: 'Leadership & benefits' },
    { to: '/impact', label: 'Impact', hint: 'Reach & legacy' },
    { to: '/faq', label: 'FAQ', hint: 'Public speaking guide' },
    { to: '/contact', label: 'Contact', hint: 'Apply & collaborate' } ] },
]
export const NAV = NAV_GROUPS.flatMap(g => g.items)

function SidePeek({ open, onClose, returnRef }: { open: boolean; onClose: () => void; returnRef: React.RefObject<HTMLButtonElement> }) {
  const panel = useRef<HTMLElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return }
      if (e.key !== 'Tab' || !panel.current) return
      const f = [...panel.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled])')]
      if (!f.length) return
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', k)
    const ret = returnRef.current
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = prev; ret?.focus() }
  }, [open, onClose, returnRef])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50">
      <div data-testid="backdrop" className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm" style={{ animation: 'fadeIn .25s ease both' }} onClick={onClose} aria-hidden />
      <aside ref={panel} id="side-nav" role="dialog" aria-modal="true" aria-label="Site navigation"
        className="absolute right-0 top-0 flex h-full w-[min(24rem,92vw)] flex-col border-l border-white/10 bg-ink-900 shadow-2xl" style={{ animation: 'slideIn .3s cubic-bezier(.2,.8,.2,1) both' }}>
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <span className="font-display text-lg font-extrabold text-white">INTERACT<span className="text-accent-400">UP</span></span>
          <button ref={closeBtn} className="btn-ghost !px-4" onClick={onClose} aria-label="Close navigation">Close ✕</button>
        </div>
        <nav aria-label="Primary" className="flex-1 overflow-y-auto px-3 py-4">
          <NavLink to="/" end onClick={onClose} className={({ isActive }) => `mb-2 flex items-center justify-between rounded-xl px-3 py-3 ${isActive ? 'bg-white/10 text-white' : 'text-slate-200 hover:bg-white/5'}`}><span className="font-semibold">Home</span><Icon name="arrow" className="h-4 w-4 text-slate-500" /></NavLink>
          {NAV_GROUPS.map(g => (
            <div key={g.title} className="mt-4">
              <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-400">{g.title}</p>
              <ul className="mt-1">{g.items.map(n => (
                <li key={n.to}><NavLink to={n.to} onClick={onClose} className={({ isActive }) => `group flex items-center justify-between rounded-xl px-3 py-2.5 transition ${isActive ? 'bg-brand-500/15 text-white ring-1 ring-brand-400/40' : 'text-slate-200 hover:bg-white/5'}`}>
                  <span><span className="block font-semibold">{n.label}</span><span className="block text-xs text-slate-400">{n.hint}</span></span>
                  <Icon name="arrow" className="h-4 w-4 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-white" /></NavLink></li>))}</ul>
            </div>))}
        </nav>
        <div className="space-y-2 border-t border-white/10 p-4">
          <a className="btn-primary w-full" href={LINKS.whatsappCommunity} target="_blank" rel="noreferrer noopener">Join the community</a>
          <div className="flex justify-between text-xs text-slate-400"><Link onClick={onClose} to="/members" className="hover:text-white">Member portal</Link><Link onClick={onClose} to="/governance" className="hover:text-white">Accountability policy</Link></div>
        </div>
      </aside>
    </div>)
}

export default function Layout() {
  const [open, setOpen] = useState(false)
  const menuBtn = useRef<HTMLButtonElement>(null)
  const loc = useLocation()
  useEffect(() => setOpen(false), [loc.pathname])
  const close = () => setOpen(false)
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-white focus:p-2 focus:text-black">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-950/80 backdrop-blur-xl">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link to="/" aria-label="InteractUp Nexus home" className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-white">
            <span aria-hidden className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 text-sm">IU</span>INTERACT<span className="-ml-1.5 text-accent-400">UP</span></Link>
          <div className="flex items-center gap-2">
            <a className="btn-primary hidden sm:inline-flex" href={LINKS.whatsappCommunity} target="_blank" rel="noreferrer noopener">Join us</a>
            <button ref={menuBtn} className="btn-ghost" aria-haspopup="dialog" aria-expanded={open} aria-controls="side-nav" onClick={() => setOpen(true)}>
              <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h10" /></svg>Menu</button>
          </div>
        </div>
      </header>
      <SidePeek open={open} onClose={close} returnRef={menuBtn} />
      <main id="main" className="flex-1"><Outlet /></main>
      <footer className="border-t border-white/10 bg-ink-900/60 py-12 text-sm text-slate-400">
        <div className="container-page grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2"><p className="font-display text-lg font-bold text-white">INTERACT<span className="text-accent-400">UP</span></p><p className="mt-3 max-w-md">A hackathon concept reimagining interactup.in for the InteractUp Nexus challenge. This is not the official website. Statistics are claims made by the organisation; prototype tools run in your browser only.</p></div>
          <div><p className="font-semibold text-white">Explore</p><ul className="mt-3 grid gap-1.5">{NAV.slice(0, 6).map(n => <li key={n.to}><Link to={n.to} className="hover:text-white">{n.label}</Link></li>)}</ul></div>
          <div><p className="font-semibold text-white">Connect</p><ul className="mt-3 grid gap-1.5">
            <li><a className="hover:text-white" href={LINKS.whatsappContact} target="_blank" rel="noreferrer noopener">WhatsApp</a></li>
            <li><a className="hover:text-white" href={LINKS.linkedin} target="_blank" rel="noreferrer noopener">LinkedIn</a></li>
            <li><a className="hover:text-white" href={LINKS.instagram} target="_blank" rel="noreferrer noopener">Instagram</a></li>
            <li><a className="hover:text-white" href={LINKS.officialSite} target="_blank" rel="noreferrer noopener">Official site</a></li>
            <li><Link className="hover:text-white" to="/governance">Accountability policy</Link></li>
            <li><Link className="hover:text-white" to="/members">Member portal</Link></li></ul></div>
        </div>
      </footer>
    </div>
  )
}
