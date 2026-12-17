import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type ButtonProps = {
  children: ReactNode
  to?: string
  href?: string
  variant?: 'primary' | 'dark' | 'ghost'
  className?: string
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 focus-visible:-translate-y-0.5'
const variants = {
  primary: 'bg-saffron text-ink hover:bg-[#ffb73f]',
  dark: 'bg-ink text-paper hover:bg-ink-soft',
  ghost: 'border border-current/30 hover:border-current',
}

export function Button({ children, to, href, variant = 'primary', className = '' }: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (to) return <Link to={to} className={cls}>{children}</Link>
  const external = href?.startsWith('http')
  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  dark = false,
}: {
  id?: string
  eyebrow?: string
  title?: string
  intro?: string
  children: ReactNode
  dark?: boolean
}) {
  return (
    <section id={id} className={dark ? 'bg-ink text-paper' : ''}>
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        {(eyebrow || title) && (
          <header className="mb-10 max-w-2xl">
            {eyebrow && (
              <p className={`mb-3 text-xs font-bold uppercase tracking-[0.18em] ${dark ? 'text-saffron' : 'text-saffron-deep'}`}>
                {eyebrow}
              </p>
            )}
            {title && <h2 className="font-display text-3xl leading-tight md:text-5xl">{title}</h2>}
            {intro && <p className={`mt-4 text-lg ${dark ? 'text-paper/75' : 'text-muted'}`}>{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children?: ReactNode }) {
  return (
    <div className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <p className="rise mb-3 text-xs font-bold uppercase tracking-[0.18em] text-saffron">{eyebrow}</p>
        <h1 className="rise max-w-3xl font-display text-4xl leading-[1.05] md:text-6xl">{title}</h1>
        <p className="rise mt-5 max-w-2xl text-lg text-paper/75">{intro}</p>
        {children && <div className="rise mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </div>
  )
}

/** Honest status note for prototype / unverified material. */
export function Notice({ tone = 'info', children }: { tone?: 'info' | 'warn'; children: ReactNode }) {
  const cls = tone === 'warn' ? 'border-vermilion/50 bg-vermilion/10' : 'border-teal/40 bg-teal/10'
  return (
    <p role="note" className={`rounded-xl border px-4 py-3 text-sm ${cls}`}>
      {children}
    </p>
  )
}
