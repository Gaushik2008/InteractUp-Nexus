import { useRef, useState } from 'react'
import { Button, Card, Head, Section, Field, inputCls } from '../components/ui'
import { COLLEGE_BENEFITS, LIVE_PROJECTS, PROJECT_CITIES } from '../data/content'
import { waLink } from '../lib/links'

const OPTIONS = ['College collaboration', 'Pan-India live project audits', 'Branded competitions']

export default function Partners() {
  const dlg = useRef<HTMLDialogElement>(null)
  const [type, setType] = useState(OPTIONS[0])
  const [org, setOrg] = useState('')
  const [name, setName] = useState('')
  const open = (t: string) => { setType(t); dlg.current?.showModal() }
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    window.open(waLink(`Hello InteractUp, I'd like to explore: ${type}.\nOrganisation: ${org}\nContact: ${name}`), '_blank', 'noopener')
    dlg.current?.close()
  }
  return (
    <>
      <Section className="!pb-8">
        <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-mint">Partners</p>
        <h1 className="max-w-3xl text-4xl font-extrabold md:text-6xl">Colleges and companies, <span className="grad-text">one network.</span></h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">Launch an official campus chapter, or put trained student teams on real field projects across Indian cities.</p>
        <div className="mt-7 flex flex-wrap gap-3"><Button onClick={() => open(OPTIONS[0])}>Open a college collab</Button><Button variant="ghost" onClick={() => open(OPTIONS[1])}>Start a live project</Button></div>
      </Section>
      <Section tone="alt" id="colleges">
        <Head eyebrow="For colleges" title="Seven benefits of a partner chapter" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{COLLEGE_BENEFITS.map((b, i) => <Card key={b.title}><span className="text-sm font-bold text-rose">0{i + 1}</span><h3 className="mb-2 mt-1 text-lg font-semibold">{b.title}</h3><p className="text-muted">{b.desc}</p></Card>)}</div>
        <div className="mt-8"><Button variant="ghost" onClick={() => window.open(waLink('Hello InteractUp, please share partner chapter details for our college.'), '_blank', 'noopener')}>Request partner chapter details</Button></div>
      </Section>
      <Section id="projects">
        <Head eyebrow="For companies & brands" title="Six live-project tracks">Multi-city assignments delivered by InteractUp student teams.</Head>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{LIVE_PROJECTS.map((p) => <Card key={p.title}><h3 className="text-lg font-semibold">{p.title}</h3><p className="mt-2 text-muted">{p.desc}</p></Card>)}</div>
        <p className="mt-8 text-sm text-faint">Cities named on the official site:</p>
        <ul className="mt-2 flex flex-wrap gap-2">{PROJECT_CITIES.map((c) => <li key={c} className="rounded-full border border-line-2 px-3.5 py-1.5 text-sm">{c}</li>)}</ul>
        <div className="mt-8 flex flex-wrap gap-3"><Button onClick={() => open(OPTIONS[2])}>Plan a branded competition</Button></div>
      </Section>
      <dialog ref={dlg} className="m-auto w-[calc(100%-2rem)] max-w-[540px] rounded-[1.625rem] border border-line-2 bg-surface p-8 text-fg backdrop:bg-black/75 backdrop:backdrop-blur-sm" aria-labelledby="collab-t">
        <div className="mb-5 flex items-start justify-between gap-4"><h2 id="collab-t" className="text-2xl font-bold">Start a collaboration</h2><button aria-label="Close" onClick={() => dlg.current?.close()} className="h-9 w-9 rounded-full border border-line-2">✕</button></div>
        <form onSubmit={submit} className="grid gap-4">
          <Field label="Collaboration type"><select value={type} onChange={(e) => setType(e.target.value)} className={inputCls}>{OPTIONS.map((o) => <option key={o}>{o}</option>)}</select></Field>
          <Field label="Organisation"><input required value={org} onChange={(e) => setOrg(e.target.value)} className={inputCls} autoComplete="organization" /></Field>
          <Field label="Your name"><input required value={name} onChange={(e) => setName(e.target.value)} className={inputCls} autoComplete="name" /></Field>
          <Button type="submit" variant="wa">Continue to WhatsApp</Button>
          <p className="text-xs text-faint">This opens WhatsApp with a prefilled message. Nothing is stored or sent by this website.</p>
        </form>
      </dialog>
    </>
  )
}
