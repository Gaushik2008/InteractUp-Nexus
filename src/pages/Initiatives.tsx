import PageHeader from '../components/PageHeader'
import { INITIATIVES } from '../data/initiatives'
export default function Initiatives() {
  return (<><PageHeader eyebrow="13 specialised ecosystems" title="Everything under one roof">From stage fear and valuations to live projects and global exchanges.</PageHeader>
    <section className="section"><div className="container-page grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {INITIATIVES.map(i => <article key={i.name} className="card"><p className="text-xs text-accent-400">{i.tagline}</p><h2 className="mt-1 text-xl font-bold">{i.name}</h2><p className="mt-2 text-slate-300">{i.description}</p></article>)}
    </div></section></>)
}
