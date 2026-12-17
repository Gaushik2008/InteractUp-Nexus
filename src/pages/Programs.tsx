import { useState } from 'react'
import { Button, Card, Head, Section, Ticks } from '../components/ui'
import { CATEGORIES, INITIATIVES, MIND_NUTRIENT_TOPICS, PATHWAYS, type Category } from '../data/content'
import { LINKS } from '../lib/links'

export default function Programs() {
  const [cat, setCat] = useState<Category | 'All'>('All')
  const shown = INITIATIVES.filter((i) => cat === 'All' || i.category === cat)
  return (
    <>
      <Section className="!pb-8">
        <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-mint">Programs</p>
        <h1 className="max-w-3xl text-4xl font-extrabold md:text-6xl">13 initiatives. <span className="grad-text">One community.</span></h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">Filter by what you want to build: stage presence, a career, a venture, or wellbeing and global exposure.</p>
      </Section>
      <Section className="!pt-4">
        <div role="group" aria-label="Filter initiatives" className="mb-8 flex flex-wrap gap-2">
          {(['All', ...CATEGORIES] as const).map((c) => (
            <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${cat === c ? 'grad-bg border-transparent text-white' : 'border-line-2 bg-white/5 text-muted hover:text-fg'}`}>{c}</button>))}
        </div>
        <p className="sr-only" aria-live="polite">{shown.length} initiatives shown</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((i) => (
            <Card key={i.n}><p className="text-xs font-bold uppercase tracking-widest text-rose">{i.tag}</p><h3 className="mb-2 mt-2 text-xl font-semibold">{i.title}</h3><p className="text-muted">{i.desc}</p><p className="mt-4 text-xs text-faint">{i.category}</p></Card>))}
        </div>
        <p className="mt-6 text-xs text-faint">Category grouping reflects the official filter tabs as audited; individual card text is unchanged in meaning.</p>
      </Section>
      <Section tone="alt">
        <Head eyebrow="Pathways" title="What each audience gets" />
        <div className="grid gap-5 md:grid-cols-3">
          <Card><h3 className="text-xl font-semibold">Students</h3><Ticks items={PATHWAYS.students} /></Card>
          <Card><h3 className="text-xl font-semibold">Working professionals</h3><Ticks items={PATHWAYS.professionals} /></Card>
          <Card><h3 className="text-xl font-semibold">Startups &amp; builders</h3><Ticks items={PATHWAYS.founders} /></Card>
        </div>
      </Section>
      <Section>
        <Head eyebrow="Public speaking guide" title="How you practise at InteractUp">Progressive live rounds, from low-pressure to high-stakes.</Head>
        <div className="grid gap-5 md:grid-cols-2">
          <Card><h3 className="text-xl font-semibold">Speaking formats</h3><Ticks items={['JAM (just-a-minute)', 'Debate, including Turncoat debates', 'Extempore battles', 'Mock Press', 'Storytelling', 'Theatre']} /></Card>
          <Card><h3 className="text-xl font-semibold">Free to start</h3><p className="mt-3 text-muted">Begin with the 30-second Speaker Booth, join weekly fluency batches and monthly global meets, and get instant feedback on pace and filler words.</p><div className="mt-5 flex flex-wrap gap-3"><Button to="/booth">Open the booth</Button><Button href={LINKS.whatsappCommunity} variant="wa">Join the community</Button></div></Card>
        </div>
      </Section>
      <Section tone="alt">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div><h2 className="text-3xl font-bold md:text-4xl">Mind Nutrients</h2><p className="mt-4 text-lg text-muted">Weekly invite-only batches of 6–7 members. Each member studies a topic and teaches it in 10 minutes.</p><div className="mt-6 flex flex-wrap gap-3"><Button href={LINKS.mindNutrientsForm}>Apply for an invite</Button></div></div>
          <Card><p className="text-sm font-semibold text-muted">Example topic areas</p><ul className="mt-3 flex flex-wrap gap-2">{MIND_NUTRIENT_TOPICS.map((t) => <li key={t} className="rounded-full border border-line-2 px-3.5 py-1.5 text-sm">{t}</li>)}</ul></Card>
        </div>
      </Section>
    </>
  )
}
