import { useState } from 'react'
import { Button, Callout, Card, Faq, Head, Section, Field, inputCls } from '../components/ui'
import { FAQ } from '../data/content'
import { LINKS, waLink } from '../lib/links'

const PORTAL = [
  ['Join the WhatsApp community', 'Official community group', LINKS.whatsappCommunity],
  ['Startup co-founder / pitch deck', 'Startup Launchpad application', LINKS.startupForm],
  ['Mind Nutrients invite', 'Invite-only peer-teaching batches', LINKS.mindNutrientsForm],
] as const

export default function Contact() {
  const [name, setName] = useState('')
  const [who, setWho] = useState('Student')
  const [msg, setMsg] = useState('')
  const send = (e: React.FormEvent) => { e.preventDefault(); window.open(waLink(`Hello InteractUp, I am ${name} (${who}).\n${msg}`), '_blank', 'noopener') }
  return (
    <>
      <Section className="!pb-6">
        <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-mint">Contact &amp; applications</p>
        <h1 className="max-w-3xl text-4xl font-extrabold md:text-6xl">Talk to <span className="grad-text">InteractUp.</span></h1>
      </Section>
      <Section className="!pt-4" id="apply">
        <Head eyebrow="Application hub" title="Every way in, in one place" />
        <div className="grid gap-5 md:grid-cols-3">
          {PORTAL.map(([t, d, h]) => <Card key={t}><h3 className="text-lg font-semibold">{t}</h3><p className="mb-4 mt-2 text-muted">{d}</p><Button href={h} variant="ghost" className="!px-4 !py-2 text-sm">Open ↗</Button></Card>)}
          <Card><h3 className="text-lg font-semibold">University Immersion proposal</h3><p className="mb-4 mt-2 text-muted">For colleges and institutions.</p><Button to="/immersion#proposal" variant="ghost" className="!px-4 !py-2 text-sm">Request proposal</Button></Card>
          <Card><h3 className="text-lg font-semibold">College chapter / company collab</h3><p className="mb-4 mt-2 text-muted">Partner programmes.</p><Button to="/partners" variant="ghost" className="!px-4 !py-2 text-sm">Partner with us</Button></Card>
          <Card><h3 className="text-lg font-semibold">National Core Committee</h3><p className="mb-4 mt-2 text-muted">Volunteer for Round 1 of selection.</p><Button to="/committee" variant="ghost" className="!px-4 !py-2 text-sm">Learn more</Button></Card>
        </div>
      </Section>
      <Section tone="alt">
        <div className="grid items-start gap-12 md:grid-cols-2">
          <div><Head eyebrow="Send a message" title="Start a conversation" />
            <form onSubmit={send} className="grid gap-4">
              <Field label="Your name"><input required value={name} onChange={(e) => setName(e.target.value)} className={inputCls} autoComplete="name" /></Field>
              <Field label="I am a"><select value={who} onChange={(e) => setWho(e.target.value)} className={inputCls}>{['Student', 'Working professional', 'Founder', 'College representative', 'Company / brand'].map((o) => <option key={o}>{o}</option>)}</select></Field>
              <Field label="Message"><textarea required value={msg} onChange={(e) => setMsg(e.target.value)} rows={4} className={inputCls} /></Field>
              <Button type="submit" variant="wa">Continue to WhatsApp</Button>
              <Callout>No data is stored by this site. WhatsApp opens with your message prefilled; you choose whether to send it.</Callout>
            </form></div>
          <div><Head eyebrow="Channels" title="Find us" />
            <ul className="grid gap-3">{[['WhatsApp contact', LINKS.whatsappContact], ['WhatsApp community', LINKS.whatsappCommunity], ['LinkedIn', LINKS.linkedin], ['Instagram', LINKS.instagram], ['Official website', LINKS.officialSite]].map(([l, h]) => <li key={l}><a className="flex items-center justify-between rounded-2xl border border-line bg-surface px-5 py-4 transition hover:border-line-2" href={h} target="_blank" rel="noopener noreferrer"><span className="font-semibold">{l}</span><span aria-hidden className="text-mint">↗</span></a></li>)}</ul></div>
        </div>
      </Section>
      <Section id="faq">
        <Head eyebrow="FAQ" title="Public speaking questions" />
        <Faq items={FAQ} />
      </Section>
    </>
  )
}
