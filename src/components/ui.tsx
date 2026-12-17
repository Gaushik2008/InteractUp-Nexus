import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

const base = 'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-semibold transition hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0'
const variants = {
  primary: 'grad-bg text-white shadow-[0_10px_34px_rgba(255,93,143,.32)] hover:shadow-[0_14px_42px_rgba(255,93,143,.5)]',
  ghost: 'border border-line-2 bg-white/5 hover:bg-white/10',
  wa: 'bg-[#1fb855] text-[#031a0c]',
} as const
type Variant = keyof typeof variants

interface BtnProps { children: ReactNode; variant?: Variant; to?: string; href?: string; onClick?: () => void; disabled?: boolean; type?: 'button' | 'submit'; className?: string }
export function Button({ children, variant = 'primary', to, href, onClick, disabled, type = 'button', className = '' }: BtnProps) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (to) return <Link to={to} className={cls}>{children}</Link>
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>
  return <button type={type} onClick={onClick} disabled={disabled} className={cls}>{children}</button>
}

export function Section({ children, id, tone = 'base', className = '' }: { children: ReactNode; id?: string; tone?: 'base' | 'alt'; className?: string }) {
  return (
    <section id={id} className={`py-20 md:py-24 ${tone === 'alt' ? 'bg-ink-2 border-y border-line' : ''} ${className}`}>
      <div className="mx-auto max-w-[1180px] px-6">{children}</div>
    </section>
  )
}

export function Head({ eyebrow, title, children, center }: { eyebrow?: string; title: ReactNode; children?: ReactNode; center?: boolean }) {
  return (
    <div className={`mb-12 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-mint">{eyebrow}</p>}
      <h2 className="text-3xl font-bold md:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-lg text-muted">{children}</p>}
    </div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[1.125rem] border border-line bg-gradient-to-b from-surface to-ink-2 p-6 transition hover:-translate-y-1 hover:border-line-2 hover:shadow-2xl hover:shadow-black/40 ${className}`}>{children}</div>
}

export function Badge({ children, tone = 'mint' }: { children: ReactNode; tone?: 'mint' | 'amber' | 'mute' }) {
  const t = { mint: 'bg-mint/15 text-mint', amber: 'bg-amber/15 text-amber', mute: 'bg-white/10 text-muted' }[tone]
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-[.7rem] font-bold uppercase tracking-wider ${t}`}>{children}</span>
}

export function Callout({ children, title }: { children: ReactNode; title?: string }) {
  return <div role="note" className="rounded-2xl border border-amber/35 bg-amber/10 p-4 text-sm text-[#ecdcae]">{title && <strong className="text-amber">{title} </strong>}{children}</div>
}

export function Ticks({ items }: { items: string[] }) {
  return <ul className="mt-4 grid gap-2.5">{items.map((i) => <li key={i} className="relative pl-6 text-muted"><span aria-hidden className="absolute left-0 font-extrabold text-mint">✓</span>{i}</li>)}</ul>
}

/** Accessible tablist. Keyboard: arrow keys move between tabs. */
export function Tabs({ tabs, label }: { tabs: { id: string; label: string; content: ReactNode }[]; label: string }) {
  const [active, setActive] = useState(tabs[0].id)
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length].id
    setActive(next); document.getElementById(`tab-${next}`)?.focus()
  }
  return (
    <div>
      <div role="tablist" aria-label={label} className="mb-8 flex flex-wrap gap-2">
        {tabs.map((t, i) => (
          <button key={t.id} id={`tab-${t.id}`} role="tab" aria-selected={active === t.id} aria-controls={`panel-${t.id}`} tabIndex={active === t.id ? 0 : -1}
            onClick={() => setActive(t.id)} onKeyDown={(e) => onKey(e, i)}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${active === t.id ? 'grad-bg border-transparent text-white' : 'border-line-2 bg-white/5 text-muted hover:text-fg'}`}>{t.label}</button>
        ))}
      </div>
      {tabs.map((t) => <div key={t.id} id={`panel-${t.id}`} role="tabpanel" aria-labelledby={`tab-${t.id}`} hidden={active !== t.id} className="rise">{t.content}</div>)}
    </div>
  )
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return <div>{items.map((f) => (
    <details key={f.q} className="group mb-3 overflow-hidden rounded-2xl border border-line bg-surface">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-[var(--font-display)] font-semibold [&::-webkit-details-marker]:hidden">{f.q}<span aria-hidden className="text-2xl text-mint transition group-open:rotate-45">+</span></summary>
      <p className="px-6 pb-5 text-muted">{f.a}</p>
    </details>))}</div>
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="grid gap-1.5 text-sm font-semibold text-muted">{label}{children}</label>
}
export const inputCls = 'w-full rounded-xl border border-line-2 bg-ink px-4 py-3 font-normal text-fg focus:border-violet focus:outline-none focus:ring-4 focus:ring-violet/30'
