import { Link } from 'react-router-dom'
import { useTitle } from '../hooks'
export default function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  useTitle(title)
  return (<section className="relative overflow-hidden border-b border-white/5 py-10 sm:py-14 md:py-20 2xl:py-24">
    <div aria-hidden className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
    <div className="container-page relative max-w-4xl 2xl:max-w-5xl" style={{ animation: 'rise .95s cubic-bezier(.22,1,.36,1) both' }}>
      <nav aria-label="Breadcrumb" className="text-xs text-slate-400"><Link to="/" className="hover:text-white">Home</Link> <span aria-hidden>/</span> <span className="text-slate-300">{eyebrow}</span></nav>
      <p className="eyebrow mt-4">{eyebrow}</p>
      <h1 className="gradient-text mt-3 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl 2xl:text-6xl">{title}</h1>
      {children && <p className="mt-4 max-w-3xl text-lg text-slate-300">{children}</p>}
    </div></section>)
}
