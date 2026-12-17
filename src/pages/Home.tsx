import { Link } from 'react-router-dom'
import { AUDIENCES, CLAIMS, INITIATIVES, LINKS, TAGLINE } from '../content/site'
import { Button, Section } from '../components/ui'

export default function Home() {
  return (
    <>
      <div className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-saffron/20 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-24 h-[24rem] w-[24rem] rounded-full bg-teal/25 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-32">
          <p className="rise mb-4 text-xs font-bold uppercase tracking-[0.2em] text-saffron">
            Free public speaking · debate · leadership
          </p>
          <h1 className="rise max-w-4xl font-display text-5xl leading-[1.02] md:text-7xl">
            Start speaking. <em className="text-saffron">Keep growing.</em>
          </h1>
          <p className="rise mt-6 max-w-2xl text-lg text-paper/75">{TAGLINE}</p>
          <div className="rise mt-9 flex flex-wrap gap-3">
            <Button to="/booth">Try the 30-second booth</Button>
            <Button to="/circle-finder" variant="ghost">Find your circle</Button>
          </div>
          <dl className="rise mt-14 flex flex-wrap gap-x-10 gap-y-4">
            {CLAIMS.map((c) => (
              <div key={c.label}>
                <dt className="text-sm text-paper/60">{c.label}</dt>
                <dd className="font-display text-4xl">{c.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-paper/50">Figures as stated by InteractUp; not independently verified.</p>
        </div>
      </div>

      <Section eyebrow="Start here" title="Which door are you walking through?" intro="Four entry points, one community.">
        <ul className="grid gap-5 md:grid-cols-2">
          {AUDIENCES.map((a, i) => (
            <li key={a.slug}>
              <Link
                to={a.to}
                className="group flex h-full flex-col rounded-[var(--radius-card)] border border-ink/10 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
              >
                <span className="font-display text-sm text-saffron-deep">0{i + 1}</span>
                <h3 className="mt-2 font-display text-2xl">{a.title}</h3>
                <p className="mt-3 flex-1 text-muted">{a.blurb}</p>
                <span className="mt-6 text-sm font-semibold">{a.cta} <span aria-hidden className="inline-block transition group-hover:translate-x-1">→</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section dark eyebrow="13 specialised initiatives" title="A community with a place for every ambition.">
        <ul className="flex flex-wrap gap-3">
          {INITIATIVES.map((i) => (
            <li key={i.id} className="rounded-full border border-paper/25 px-4 py-2 text-sm">{i.name}</li>
          ))}
        </ul>
        <div className="mt-8"><Button to="/programmes">See all programmes</Button></div>
      </Section>

      <Section eyebrow="Try it" title="Learn by doing, not by reading.">
        <div className="grid gap-5 md:grid-cols-2">
          <Link to="/booth" className="rounded-[var(--radius-card)] bg-saffron p-8 transition hover:-translate-y-1">
            <h3 className="font-display text-2xl">30-Second Speaker Booth</h3>
            <p className="mt-2">Speak on a prompt and get a scorecard for pace, fillers and fluency. Runs in your browser.</p>
          </Link>
          <Link to="/circle-finder" className="rounded-[var(--radius-card)] bg-teal p-8 text-paper transition hover:-translate-y-1">
            <h3 className="font-display text-2xl">Find Your Circle</h3>
            <p className="mt-2">Three questions to match you with initiatives.</p>
          </Link>
        </div>
      </Section>

      <Section dark eyebrow="Join in" title="Ready when you are.">
        <div className="flex flex-wrap gap-3">
          <Button href={LINKS.whatsappCommunity}>Join the WhatsApp community</Button>
          <Button href={LINKS.whatsappContact} variant="ghost">Talk to the team</Button>
        </div>
      </Section>
    </>
  )
}
