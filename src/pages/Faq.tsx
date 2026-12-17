import PageHeader from '../components/PageHeader'
import { FAQ } from '../data/content'
import Ext from '../components/Ext'
import { LINKS } from '../data/links'
export default function Faq() {
  return (<><PageHeader eyebrow="Public speaking guide & FAQ" title="Learn & practise public speaking globally">Everything you need to start conquering stage fear, building fluency, and speaking confidently.</PageHeader>
    <section className="section"><div className="container-page max-w-3xl space-y-3">
      {FAQ.map(([q, a]) => <details key={q} className="card group"><summary className="cursor-pointer font-semibold text-white">{q}</summary><p className="mt-3 text-slate-300">{a}</p></details>)}
      <div className="flex flex-wrap gap-3 pt-6"><Ext href={LINKS.linkedin}>LinkedIn</Ext><Ext kind="ghost" href={LINKS.instagram}>Instagram</Ext></div>
    </div></section></>)
}
