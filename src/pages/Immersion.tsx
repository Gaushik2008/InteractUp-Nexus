import { useState } from 'react'
import { Badge, Button, Card, Callout, Field, Head, Section, Ticks, inputCls } from '../components/ui'
import { IMMERSION } from '../data/content'
import { LINKS, waLink } from '../lib/links'

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
const inr = (n: number) => '₹' + n.toLocaleString('en-IN')

export default function Immersion() {
  const [students, setStudents] = useState(20)
  const [days, setDays] = useState(2)
  const perStudent = IMMERSION.perStudentPerDay * days
  const total = perStudent * students
  const [f, setF] = useState({ uni: '', coord: '', email: '', phone: '', cohort: '20', month: '' })
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value })
  const send = (e: React.FormEvent) => {
    e.preventDefault()
    window.open(waLink(`University Immersion proposal request\nUniversity/College: ${f.uni}\nFaculty/Coordinator: ${f.coord}\nOfficial email: ${f.email}\nPhone/WhatsApp: ${f.phone}\nCohort size: ${f.cohort}\nPreferred month: ${f.month}`), '_blank', 'noopener')
  }
  return (
    <>
      <Section className="!pb-8">
        <Badge>New Delhi edition</Badge>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold md:text-6xl">University <span className="grad-text">Immersion</span> Program</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">Designed for Deans, IQAC and Placement Cells: a flexible 2–7 day programme where students learn by doing across Delhi's real market and cultural landscape.</p>
        <dl className="mt-8 grid max-w-3xl gap-4 sm:grid-cols-4">
          {[['Duration', '2–7 days'], ['Cohort', '20+ students'], ['Location', 'New Delhi'], ['From', '₹3,000 / student / day']].map(([k, v]) => <div key={k} className="rounded-2xl border border-line bg-surface p-4"><dt className="text-xs text-faint">{k}</dt><dd className="font-[var(--font-display)] font-bold">{v}</dd></div>)}
        </dl>
        <div className="mt-8 flex flex-wrap gap-3"><Button onClick={() => go('estimator')}>Estimate cohort investment</Button><Button onClick={() => go('proposal')} variant="ghost">Request proposal</Button></div>
      </Section>

      <Section tone="alt" id="pedagogy">
        <Head eyebrow="Pedagogical architecture" title="A four-stage learning cycle">Each experience runs through the same loop.</Head>
        <ol className="grid gap-4 md:grid-cols-4">{IMMERSION.cycle.map((c, i) => <li key={c}><Card className="h-full"><span className="grad-text font-[var(--font-display)] text-3xl font-extrabold">0{i + 1}</span><p className="mt-2 font-semibold">{c}</p></Card></li>)}</ol>
        <h3 className="mb-4 mt-14 text-2xl font-bold">12 core competencies</h3>
        <ul className="flex flex-wrap gap-2">{IMMERSION.competencies.map((c) => <li key={c} className="rounded-full border border-line-2 bg-white/5 px-4 py-2 text-sm">{c}</li>)}</ul>
      </Section>

      <Section id="workshops">
        <Head eyebrow="Workshops & performance arenas" title="High-accountability stages">Personality and leadership workshops, plus three signature formats. Individual tracking and InteractUp Credits record each student's progress.</Head>
        <div className="grid gap-5 md:grid-cols-3">{IMMERSION.workshops.map((w) => <Card key={w.title}><h3 className="text-xl font-semibold">{w.title}</h3><p className="mt-2 text-muted">{w.desc}</p></Card>)}</div>
      </Section>

      <Section tone="alt" id="simulations">
        <div className="grid gap-10 md:grid-cols-2">
          <div><Head eyebrow="Flagship field simulation" title="The Real Delhi Market Challenge">A seeded market task, with strategic and technical competitions alongside it.</Head></div>
          <Card><h3 className="text-xl font-semibold">10 mind games, three categories</h3><ul className="mt-4 flex flex-wrap gap-2">{IMMERSION.mindGameCategories.map((c) => <li key={c} className="rounded-full border border-line-2 px-4 py-2 text-sm">{c}</li>)}</ul><p className="mt-4 text-xs text-faint">Individual game names are not published on the official page.</p></Card>
        </div>
      </Section>

      <Section id="delhi">
        <Head eyebrow="City & cultural exposure" title="Delhi, beyond the classroom">Guided sightseeing across heritage, governance and commercial landmarks, plus evening events.</Head>
        <div className="grid gap-5 md:grid-cols-2">
          <Card><h3 className="text-xl font-semibold">Evening events</h3><Ticks items={['Live music', 'Open-stage showcase', 'Grand finale']} /></Card>
          <Card><h3 className="text-xl font-semibold">Post-immersion pathways</h3><Ticks items={['International Youth Summit (December edition)', 'Access to future summits and arenas']} /></Card>
        </div>
      </Section>

      <Section tone="alt" id="itinerary">
        <Head eyebrow="Modular schedule" title="Flexible and extendable">The standard programme covers Days 1–3, extendable to Day 7 and beyond.</Head>
        <div className="grid gap-4 md:grid-cols-4">{['Day 1', 'Day 2', 'Day 3 (standard check-out)', 'Extendable Days 3–7+'].map((d) => <Card key={d}><p className="font-semibold">{d}</p></Card>)}</div>
        <p className="mt-5 max-w-3xl text-sm text-muted">Extensions can add industry visits, technical sprints and deeper Delhi circuits. A day-by-day activity plan is not published on the official page, so none is shown here.</p>
      </Section>

      <Section id="estimator">
        <Head eyebrow="Institutional investment" title="Cohort budget estimator" />
        <div className="grid gap-8 md:grid-cols-2">
          <Card className="hover:!translate-y-0">
            <div className="grid gap-5">
              <Field label={`Students: ${students}`}><input type="range" min={20} max={200} step={5} value={students} onChange={(e) => setStudents(+e.target.value)} className="accent-violet" /></Field>
              <Field label={`Days: ${days}`}><input type="range" min={2} max={7} value={days} onChange={(e) => setDays(+e.target.value)} className="accent-violet" /></Field>
            </div>
            <div className="mt-6 rounded-2xl border border-line-2 bg-ink p-5" aria-live="polite"><p className="text-sm text-faint">Starting estimate</p><p className="font-[var(--font-display)] text-4xl font-extrabold">{inr(total)}</p><p className="text-sm text-muted">{inr(perStudent)} per student · {students} students · {days} days</p></div>
            <p className="mt-3 text-xs text-faint">Based on the published starting rate of ₹3,000 per student per day. Final quotes vary with accommodation, custom workshops and industry visits.</p>
          </Card>
          <div><h3 className="text-xl font-semibold">Inclusions</h3><Ticks items={IMMERSION.inclusions} /><h3 className="mt-8 text-xl font-semibold">Learning outcomes</h3><Ticks items={IMMERSION.outcomes} /></div>
        </div>
      </Section>

      <Section tone="alt" id="proposal">
        <div className="mx-auto max-w-2xl">
          <Head eyebrow="Partner with us" title="Request a university proposal" />
          <form onSubmit={send} className="grid gap-4">
            <Field label="University / college name"><input required value={f.uni} onChange={set('uni')} className={inputCls} autoComplete="organization" /></Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Faculty / coordinator"><input required value={f.coord} onChange={set('coord')} className={inputCls} autoComplete="name" /></Field>
              <Field label="Official email"><input required type="email" value={f.email} onChange={set('email')} className={inputCls} autoComplete="email" /></Field>
              <Field label="Phone / WhatsApp"><input required type="tel" value={f.phone} onChange={set('phone')} className={inputCls} autoComplete="tel" /></Field>
              <Field label="Cohort size"><input required type="number" min={20} value={f.cohort} onChange={set('cohort')} className={inputCls} /></Field>
            </div>
            <Field label="Preferred month"><input required value={f.month} onChange={set('month')} className={inputCls} placeholder="e.g. February" /></Field>
            <Button type="submit" variant="wa">Continue to WhatsApp</Button>
            <Callout>This form does not send data to any server. It opens WhatsApp with a prefilled message to the official InteractUp number; you review and send it yourself.</Callout>
          </form>
          <p className="mt-6 text-sm text-faint">Prefer to start a chat? <a className="text-mint underline" href={LINKS.whatsappContact} target="_blank" rel="noopener noreferrer">Message InteractUp on WhatsApp</a>.</p>
        </div>
      </Section>
    </>
  )
}
