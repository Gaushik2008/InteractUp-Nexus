import { Link } from 'react-router-dom'
import { useTitle } from '../hooks'
export default function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  useTitle(title)
  return (<section className="relative border-b border-white/15 py-10 sm:py-14 md:py-20 2xl:py-24">
    <div className="container-page 2xl:max-w-[80rem]" style={{ animation: 'rise .95s cubic-bezier(.22,1,.36,1) both' }}>
      <nav aria-label="Breadcrumb" className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400"><Link to="/" className="hover:text-accent-400">Home</Link> <span aria-hidden>/</span> <span className="text-slate-300">{eyebrow}</span></nav>
      <p className="eyebrow mt-6">{eyebrow}</p>
      <h1 className="mt-3 max-w-5xl text-[clamp(2.2rem,7vw,5.75rem)]">{title}</h1>
      {children && <p className="mt-6 max-w-2xl border-l-2 border-brand-500 pl-4 text-lg text-slate-300">{children}</p>}
    </div></section>)
}
