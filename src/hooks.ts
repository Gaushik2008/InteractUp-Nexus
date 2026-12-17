import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    if (!('IntersectionObserver' in window)) { el.classList.add('in'); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.12 })
    io.observe(el); return () => io.disconnect()
  }, [])
  return ref
}
export function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => { if (hash) { setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 0) } else window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior }) }, [pathname, hash])
  return null
}
export function useTitle(t: string) { useEffect(() => { document.title = t ? `${t} · InteractUp Nexus` : 'InteractUp Nexus — Reimagined' }, [t]) }
