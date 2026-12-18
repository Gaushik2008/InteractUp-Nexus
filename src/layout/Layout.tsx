import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { LINKS } from '../data/links'
import { ScrollToTop } from '../hooks'
import Icon from '../components/Icons'
import Logo from '../components/Logo'

export const NAV_GROUPS = [
  { title: 'For you', items: [
    { to: '/students', label: 'Students', hint: 'Clubs, projects, careers' },
    { to: '/colleges', label: 'Colleges', hint: 'Campus chapters & benefits' },
    { to: '/partners', label: 'Partners', hint: 'Audits, research, activation' },
    { to: '/community', label: 'Community', hint: 'Startups, Mind Nutrients' } ] },
  { title: 'Explore', items: [
    { to: '/initiatives', label: 'Initiatives', hint: 'All 13 ecosystems' },
    { to: '/competitions', label: 'Competitions', hint: 'Debates, finance, pitches, hackathon' },
    { to: '/immersion', label: 'Immersion', hint: 'New Delhi programme' },
    { to: '/tools', label: 'Tools', hint: 'Booth, quiz, streaks' },
    { to: '/gallery', label: 'Gallery', hint: 'Live experience archive' },
    { to: '/apply', label: 'Apply', hint: 'Centralised application portal' } ] },
  { title: 'About', items: [
    { to: '/committee', label: 'Committee', hint: 'Leadership & benefits' },
    { to: '/impact', label: 'Impact', hint: 'Reach & legacy' },
    { to: '/faq', label: 'FAQ', hint: 'Public speaking guide' },
    { to: '/contact', label: 'Contact', hint: 'Apply & collaborate' } ] },
]
export const NAV = NAV_GROUPS.flatMap(g => g.items)
const row = 'group grid grid-cols-[2.25rem_1fr] items-baseline gap-2 px-3 py-2.5 transition-colors duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:bg-accent-400 hover:text-ink-950'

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
      <div data-testid="backdrop" className="absolute inset-0 bg-ink-950/80" style={{ animation: 'fadeIn .45s var(--ease) both' }} onClick={onClose} aria-hidden />
      <aside ref={panel} id="side-nav" role="dialog" aria-modal="true" aria-label="Site navigation"
        className="absolute left-0 top-0 flex h-full w-[min(26rem,90vw)] flex-col border-r-2 border-slate-100 bg-ink-950" style={{ animation: 'slideInLeft .6s var(--ease) both' }}>
        <div className="flex items-center justify-between border-b border-white/20 px-5 py-4">
          <Logo size={44} />
          <button ref={closeBtn} className="btn-ghost !px-4" onClick={onClose} aria-label="Close navigation">Close ✕</button>
        </div>
        <nav aria-label="Primary" className="flex-1 overflow-y-auto px-2 py-3">
          <NavLink to="/" end onClick={onClose} className={({ isActive }) => `${row} ${isActive ? 'text-accent-400' : 'text-slate-100'}`}>
            <span className="font-mono text-xs text-brand-400 group-hover:text-ink-950">00</span><span className="cond text-2xl !text-inherit group-hover:!text-ink-950">Home</span></NavLink>
          {NAV_GROUPS.map((g, gi) => (
            <div key={g.title} className="mt-5">
              <p className="px-3 font-mono text-xs uppercase tracking-[0.22em] text-slate-500">{g.title}</p>
              <ul className="mt-1">{g.items.map((n, i) => {
                const num = NAV_GROUPS.slice(0, gi).reduce((t, x) => t + x.items.length, 0) + i + 1
                return (<li key={n.to}><NavLink to={n.to} onClick={onClose} className={({ isActive }) => `${row} ${isActive ? 'text-accent-400' : 'text-slate-100'}`}>
                  <span className="font-mono text-xs text-brand-400 group-hover:text-ink-950">{String(num).padStart(2, '0')}</span>
                  <span><span className="cond block text-2xl !text-inherit group-hover:!text-ink-950">{n.label}</span><span className="block font-mono text-xs uppercase tracking-[0.08em] text-slate-400 group-hover:text-ink-950/80">{n.hint}</span></span></NavLink></li>)})}</ul>
            </div>))}
        </nav>
        <div className="space-y-3 border-t border-white/20 p-4">
          <a className="btn-primary w-full" href={LINKS.whatsappCommunity} target="_blank" rel="noreferrer noopener">Join the community</a>
          <div className="flex justify-between font-mono text-xs uppercase tracking-[0.1em] text-slate-400"><Link onClick={onClose} to="/members" className="hover:text-accent-400">Member portal</Link><Link onClick={onClose} to="/governance" className="hover:text-accent-400">Accountability policy</Link></div>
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
      <header className="sticky top-0 z-40 border-b border-white/20 bg-ink-950">
        <div className="container-page flex h-16 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button ref={menuBtn} className="btn-ghost !px-3.5 sm:!px-5" aria-haspopup="dialog" aria-expanded={open} aria-controls="side-nav" onClick={() => setOpen(true)}>
              <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h10" /></svg><span className="hidden min-[420px]:inline">Menu</span><span className="sr-only min-[420px]:hidden">Menu</span></button>
            <Link to="/" aria-label="InteractUp Nexus home"><Logo size={44} className="[&>span:last-child]:hidden md:[&>span:last-child]:inline" /></Link>
          </div>
          <a className="btn-primary" href={LINKS.whatsappCommunity} target="_blank" rel="noreferrer noopener">Join us</a>
        </div>
      </header>
      <SidePeek open={open} onClose={close} returnRef={menuBtn} />
      <main id="main" className="flex-1"><Outlet /></main>
      <footer className="border-t border-white/20 bg-ink-900 pt-12 text-sm text-slate-400">
        <div className="container-page grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div><Logo size={52} /><p className="mt-3 max-w-md">A hackathon concept reimagining interactup.in for the InteractUp Nexus challenge. This is not the official website. Statistics are claims made by the organisation; prototype tools run in your browser only.</p></div>
          <div><p className="font-semibold text-white">Explore</p><ul className="mt-3 grid gap-1.5">{NAV.slice(0, 6).map(n => <li key={n.to}><Link to={n.to} className="hover:text-white">{n.label}</Link></li>)}</ul></div>
          <div><p className="font-semibold text-white">More</p><ul className="mt-3 grid gap-1.5">{NAV.slice(6).map(n => <li key={n.to}><Link to={n.to} className="hover:text-white">{n.label}</Link></li>)}</ul></div>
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
