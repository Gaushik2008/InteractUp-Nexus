import { useState } from 'react'
import { INITIATIVES } from '../content/site'
import { Button, Notice, PageHero, Section } from '../components/ui'

const byId = (ids: number[]) => ids.map((id) => INITIATIVES.find((i) => i.id === id)!.name)

const QUESTIONS = [
  {
    key: 'profile', q: 'Which best describes you?',
    options: [
      { label: 'Student', add: [1, 3] },
      { label: 'Working professional', add: [2, 11] },
      { label: 'Founder or aspiring founder', add: [10, 9] },
    ],
  },
  {
    key: 'priority', q: 'What matters most right now?',
    options: [
      { label: 'Speaking confidence', add: [3, 4, 6] },
      { label: 'Career and personal brand', add: [8, 2] },
      { label: 'Real-world experience', add: [5, 10] },
      { label: 'Community and fun', add: [7, 12, 13] },
    ],
  },
  {
    key: 'time', q: 'How much time can you give?',
    options: [
      { label: 'A few hours a month', add: [12, 13] },
      { label: 'Weekends', add: [3, 5] },
      { label: 'Several hours a week', add: [5, 6, 10] },
    ],
  },
]

export default function CircleFinder() {
  const [picks, setPicks] = useState<number[][]>([])
  const step = picks.length
  const done = step === QUESTIONS.length
  const tally = new Map<number, number>()
  picks.flat().forEach((id) => tally.set(id, (tally.get(id) ?? 0) + 1))
  const top = [...tally.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id]) => id)

  return (
    <>
      <PageHero eyebrow="Circle finder" title="Find your perfect circle." intro="Three quick questions. Your answers never leave this page." />
      <Section>
        <div className="max-w-2xl">
          {!done ? (
            <>
              <p className="text-sm text-muted">Question {step + 1} of {QUESTIONS.length}</p>
              <h2 className="mt-2 font-display text-3xl">{QUESTIONS[step].q}</h2>
              <div className="mt-6 grid gap-3">
                {QUESTIONS[step].options.map((o) => (
                  <button key={o.label} onClick={() => setPicks([...picks, o.add])}
                    className="rounded-xl border border-ink/20 bg-white px-5 py-4 text-left font-medium transition hover:border-ink hover:bg-ink hover:text-paper">
                    {o.label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div aria-live="polite">
              <h2 className="font-display text-3xl">Your best-fit circles</h2>
              <ol className="mt-6 grid gap-3">
                {byId(top).map((n, i) => (
                  <li key={n} className="rounded-xl bg-ink px-5 py-4 text-paper"><span className="mr-3 text-saffron">{i + 1}</span>{n}</li>
                ))}
              </ol>
              <div className="mt-6 flex gap-3">
                <Button to="/programmes">See all programmes</Button>
                <button onClick={() => setPicks([])} className="rounded-full border border-ink/30 px-6 py-3 text-sm font-semibold">Start over</button>
              </div>
            </div>
          )}
        </div>
        <div className="mt-10"><Notice>The question wording and matching logic here are our own design; the official quiz's exact options are still being transcribed.</Notice></div>
      </Section>
    </>
  )
}
