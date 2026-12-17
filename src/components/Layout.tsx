import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { LINKS, NAV } from '../content/site'
import { Button } from './ui'

function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  const link = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3 py-2 text-sm font-medium transition ${isActive ? 'bg-paper/15 text-paper' : 'text-paper/75 hover:text-paper'}`

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:rounded focus:bg-saffron focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link to="/" className="font-display text-xl text-paper">
          Interact<span className="text-saffron">Up</span>
          <span className="ml-2 align-middle text-[10px] font-sans font-bold uppercase tracking-widest text-paper/50">Nexus</span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={link}>{n.label}</NavLink>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Button href={LINKS.whatsappCommunity} className="!py-2">Join community</Button>
        </div>
        <button
          className="rounded-lg border border-white/25 px-3 py-2 text-sm text-paper lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-white/10 px-5 pb-5 lg:hidden">
          <ul className="grid gap-1 pt-3">
            {NAV.map((n) => (
              <li key={n.to}><NavLink to={n.to} className={link}>{n.label}</NavLink></li>
            ))}
            <li><NavLink to="/circle-finder" className={link}>Circle finder</NavLink></li>
            <li><NavLink to="/announcements" className={link}>Announcements</NavLink></li>
            <li><NavLink to="/committee" className={link}>Core Committee</NavLink></li>
            <li><NavLink to="/portal" className={link}>Member portal</NavLink></li>
          </ul>
          <div className="mt-4"><Button href={LINKS.whatsappCommunity}>Join community</Button></div>
        </nav>
      )}
    </header>
  )
}

function Footer() {
  const col = 'grid gap-2 text-sm text-paper/70'
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-display text-2xl">Interact<span className="text-saffron">Up</span></p>
          <p className="mt-3 text-sm text-paper/70">
            A free public speaking, debate and leadership community.
          </p>
        </div>
        <nav aria-label="Explore" className={col}>
          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-saffron">Explore</p>
          <Link to="/students">Students</Link>
          <Link to="/colleges">Colleges</Link>
          <Link to="/partners">Partners</Link>
          <Link to="/community">Community</Link>
          <Link to="/programmes">Programmes</Link>
        </nav>
        <nav aria-label="Tools" className={col}>
          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-saffron">Try &amp; read</p>
          <Link to="/booth">Speaker Booth</Link>
          <Link to="/circle-finder">Circle finder</Link>
          <Link to="/announcements">Announcements</Link>
          <Link to="/committee">Core Committee</Link>
          <Link to="/portal">Member portal</Link>
        </nav>
        <nav aria-label="Connect" className={col}>
          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-saffron">Connect</p>
          <a href={LINKS.whatsappContact} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={LINKS.site} target="_blank" rel="noopener noreferrer">Original website</a>
        </nav>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-paper/50">
        InteractUp Nexus is a hackathon reimagination concept prototype. Not the official InteractUp website.
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return (
    <>
      <Navbar />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  )
}
