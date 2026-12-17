import { useState } from 'react'
import { Badge, Button, Callout, Card, Head, Section } from '../components/ui'
import { LINKS, waLink } from '../lib/links'

const ANNOUNCEMENTS = [
  { date: 'May 2026', title: 'Fluency-batch slots (capped at 4 people)', body: 'A limited slot offer for a fluency batch. The original booking link was not captured in the audit, so request a slot via WhatsApp.', cta: ['Ask about batches', waLink('Hello InteractUp, I would like to ask about fluency batch slots.')] },
  { date: 'May 2026', title: 'Bangalore meetup invite request', body: 'Members were invited to express interest in a Bangalore meetup.', cta: ['Ask about meetups', waLink('Hello InteractUp, I am interested in a Bangalore meetup.')] },
  { date: 'May 2026', title: '5,000 members milestone', body: 'InteractUp announced reaching 5,000 members. Elsewhere the official homepage claims 6,000+, so these figures are shown as stated by the organisation and not reconciled.', cta: null },
] as const
const FILTERS = ['All archive', 'Leader talks', 'Debates & battles', 'Reels & clips', 'Workshops & meetups']

export default function Updates() {
  const [f, setF] = useState(FILTERS[0])
  const tiles = FILTERS.slice(1).flatMap((c) => [c, c])
  const shown = tiles.filter((t) => f === FILTERS[0] || t === f)
  return (
    <>
      <Section className="!pb-6">
        <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-mint">Updates</p>
        <h1 className="max-w-3xl text-4xl font-extrabold md:text-6xl">Announcements &amp; <span className="grad-text">live experience gallery.</span></h1>
      </Section>
      <Section className="!pt-4" id="announcements">
        <Head eyebrow="Announcements archive" title="What InteractUp has announced">Dated items are kept as archive and are not presented as currently open.</Head>
        <div className="grid gap-5 md:grid-cols-3">
          {ANNOUNCEMENTS.map((a) => (
            <Card key={a.title}><div className="flex items-center gap-2"><Badge tone="mute">Archive</Badge><span className="text-sm text-faint">{a.date}</span></div><h3 className="mb-2 mt-3 text-lg font-semibold">{a.title}</h3><p className="text-muted">{a.body}</p>{a.cta && <div className="mt-4"><Button href={a.cta[1]} variant="ghost" className="!px-4 !py-2 text-sm">{a.cta[0]}</Button></div>}</Card>))}
        </div>
        <div className="mt-8"><Callout title="Newsletters.">A newsletter signup was not found during the audit, so none is offered here. Follow <a className="underline" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> or join the <a className="underline" href={LINKS.whatsappCommunity} target="_blank" rel="noopener noreferrer">WhatsApp community</a> for updates.</Callout></div>
      </Section>
      <Section tone="alt" id="gallery">
        <Head eyebrow="Live experience gallery" title="Archive, by format">Photos and clips are supplied by InteractUp; placeholders mark where media goes.</Head>
        <div role="group" aria-label="Gallery filters" className="mb-6 flex flex-wrap gap-2">{FILTERS.map((x) => <button key={x} aria-pressed={f === x} onClick={() => setF(x)} className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${f === x ? 'grad-bg border-transparent text-white' : 'border-line-2 bg-white/5 text-muted hover:text-fg'}`}>{x}</button>)}</div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{shown.map((t, i) => <div key={t + i} className="grid aspect-[4/3] place-items-center rounded-2xl border border-dashed border-line-2 bg-white/[.02] p-4 text-center text-sm text-faint">{t}<br />media pending</div>)}</div>
      </Section>
    </>
  )
}
