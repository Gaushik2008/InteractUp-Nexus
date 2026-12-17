import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { GALLERY_FILTERS } from '../data/governance'
import Ext from '../components/Ext'
import { LINKS } from '../data/links'
export interface GalleryItem { title: string; description: string; category: string; src?: string }
const ITEMS: GalleryItem[] = [] // Pending: official archive items and media. Add here; never invent.
export default function Gallery() {
  const [f, setF] = useState(GALLERY_FILTERS[0])
  const shown = ITEMS.filter(i => f === GALLERY_FILTERS[0] || i.category === f)
  return (<><PageHeader eyebrow="Community live archive" title="The live experience gallery">Real-life glimpses of masterclasses, mock presses, debate battles, and offline networking chapters.</PageHeader>
    <section className="section"><div className="container-page">
      <div role="tablist" aria-label="Archive filters" className="flex flex-wrap gap-2">{GALLERY_FILTERS.map(x => <button key={x} role="tab" aria-selected={f === x} onClick={() => setF(x)} className="tab">{x}</button>)}</div>
      {shown.length === 0 ? <div key={f} className="swap mt-6"><div className="card"><p className="text-slate-300">The archive items and photos are pending from the organisers, so nothing is shown here rather than invented. In the meantime, see real moments on their channels.</p><div className="mt-4 flex flex-wrap gap-3"><Ext href={LINKS.instagram}>Instagram</Ext><Ext kind="ghost" href={LINKS.linkedin}>LinkedIn</Ext></div></div></div>
      : <div key={f} className="swap mt-6 grid gap-4 md:grid-cols-3">{shown.map((i, n) => <article key={i.title} style={{ ['--i' as string]: n } as React.CSSProperties} className="card"><h2 className="font-bold">{i.title}</h2><p className="mt-2 text-slate-300">{i.description}</p></article>)}</div>}
    </div></section></>)
}
