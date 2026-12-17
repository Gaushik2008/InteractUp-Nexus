import PageHeader from '../components/PageHeader'
import { POLICY } from '../data/governance'
export default function Governance() {
  return (<><PageHeader eyebrow="Governance framework" title="Accountability standing & proportionality policy">Standardised framework for community standing, demerit depreciation and disciplinary protocols, as published by InteractUp.</PageHeader>
    <section className="section"><div className="container-page max-w-3xl space-y-4">{POLICY.map(([t, d], i) => <article key={t} className="card"><p className="text-xs text-accent-400">Principle {i + 1}</p><h2 className="mt-1 font-bold text-white">{t}</h2><p className="mt-2 text-slate-300">{d}</p></article>)}
      <p className="text-sm text-slate-400">Individual accountability records are confidential and are never shown publicly.</p></div></section></>)
}
