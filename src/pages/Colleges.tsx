import { useState } from 'react'
import { IMMERSION, WHATSAPP_NUMBER } from '../content/site'
import { Notice, PageHero, Section } from '../components/ui'

const inr = (n: number) => '₹' + n.toLocaleString('en-IN')

function Estimator() {
  const [students, setStudents] = useState<number>(IMMERSION.minStudents)
  const [days, setDays] = useState<number>(2)
  const perStudent = IMMERSION.ratePerStudentPerDay * days
  return (
    <div className="grid gap-6 rounded-[var(--radius-card)] bg-white p-7 shadow-sm md:grid-cols-2">
      <div>
        <label htmlFor="students" className="block text-sm font-semibold">Cohort size (minimum {IMMERSION.minStudents})</label>
        <input
          id="students" type="number" min={IMMERSION.minStudents} value={students}
          onChange={(e) => setStudents(Math.max(IMMERSION.minStudents, Number(e.target.value) || IMMERSION.minStudents))}
          className="mt-2 w-full rounded-lg border border-ink/20 px-3 py-2"
        />
        <fieldset className="mt-5">
          <legend className="text-sm font-semibold">Duration</legend>
          <div className="mt-2 flex gap-2">
            {IMMERSION.dayOptions.map((d) => (
              <button
                key={d} type="button" aria-pressed={days === d} onClick={() => setDays(d)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold ${days === d ? 'border-ink bg-ink text-paper' : 'border-ink/25'}`}
              >{d} days</button>
            ))}
          </div>
        </fieldset>
      </div>
      <div aria-live="polite" className="rounded-xl bg-ink p-6 text-paper">
        <p className="text-sm text-paper/60">Indicative estimate</p>
        <p className="font-display text-4xl">{inr(perStudent * students)}</p>
        <p className="mt-1 text-sm text-paper/70">{inr(perStudent)} per student · {students} students · {days} days</p>
        <p className="mt-4 text-xs text-paper/50">Based on the published starting rate of {inr(IMMERSION.ratePerStudentPerDay)} per student per day. Final quotes depend on accommodation tier, custom workshops and extra industry visits.</p>
      </div>
    </div>
  )
}

function InstitutionForm() {
  const [f, setF] = useState({ college: '', coordinator: '', email: '', phone: '', cohort: '', month: '' })
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value })
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = `Immersion enquiry\nInstitution: ${f.college}\nCoordinator: ${f.coordinator}\nEmail: ${f.email}\nPhone: ${f.phone}\nCohort size: ${f.cohort}\nPreferred month: ${f.month}`
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }
  const field = 'mt-1 w-full rounded-lg border border-ink/20 bg-white px-3 py-2'
  return (
    <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
      {([
        ['college', 'University or college name', 'text'],
        ['coordinator', 'Faculty coordinator', 'text'],
        ['email', 'Official email', 'email'],
        ['phone', 'Phone / WhatsApp number', 'tel'],
        ['cohort', 'Cohort size', 'number'],
        ['month', 'Preferred month', 'text'],
      ] as const).map(([k, label, type]) => (
        <label key={k} className="text-sm font-semibold">
          {label}
          <input required type={type} value={f[k]} onChange={set(k)} className={field} />
        </label>
      ))}
      <div className="md:col-span-2">
        <button className="rounded-full bg-saffron px-6 py-3 text-sm font-semibold hover:bg-[#ffb73f]">Continue to WhatsApp</button>
        <p className="mt-3 text-xs text-muted">Nothing is stored by this site. Your details are placed in a WhatsApp message to InteractUp that you send yourself.</p>
      </div>
    </form>
  )
}

export default function Colleges() {
  return (
    <>
      <PageHero
        eyebrow="Colleges & institutions"
        title="University Immersion, in New Delhi."
        intro="A 2 to 7 day programme combining live market challenges, mind games and behavioural observation for cohorts of 20 or more students."
      />
      <Section eyebrow="Pedagogy" title="A four-stage learning cycle">
        <ol className="grid gap-4 md:grid-cols-4">
          {IMMERSION.cycle.map((s, i) => (
            <li key={s} className="rounded-[var(--radius-card)] border border-ink/10 bg-white p-6">
              <span className="font-display text-saffron-deep">0{i + 1}</span>
              <p className="mt-2 font-display text-xl">{s}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section dark eyebrow="Workshops & arenas" title="Compete, perform, reflect.">
        <ul className="grid gap-3 md:grid-cols-3">
          {IMMERSION.arenas.map((a) => <li key={a} className="rounded-xl border border-paper/20 p-5">{a}</li>)}
        </ul>
        <p className="mt-6 text-paper/75">Mind games span: {IMMERSION.mindGameFilters.join(' · ')}.</p>
      </Section>
      <Section eyebrow="Investment" title="Estimate your cohort">
        <Estimator />
        <p className="mt-5 text-sm text-muted">Included: {IMMERSION.included.join(', ')}.</p>
      </Section>
      <Section eyebrow="For institutions" title="Request a tailored proposal">
        <InstitutionForm />
        <div className="mt-8">
          <Notice>Campus-chapter partnership benefits will be added once transcribed from the official homepage.</Notice>
        </div>
      </Section>
    </>
  )
}
