import { Link } from 'react-router-dom'
import { Badge, Button, Card, Faq, Head, Section, Tabs, Ticks } from '../components/ui'
import { FAQ, INITIATIVES, LIVE_PROJECTS, PATHWAYS } from '../data/content'
import { LINKS, waLink } from '../lib/links'

const TOOLS = [
  { to: '/booth', icon: '🎙️', title: '30-Second Speaker Booth', desc: 'Get an impromptu topic, speak for 30 seconds and see pace, filler words and relevance.' },
  { to: '/arena', icon: '🔥', title: 'Certificate Streak Arena', desc: 'A ladder where a loss never resets your rank. Try the simulator.' },
  { to: '/arena#circle', icon: '🧭', title: 'Find Your Circle', desc: 'Three questions, a tailored shortlist of InteractUp initiatives.' },
  { to: '/arena#linkedin', icon: '💼', title: 'LinkedIn Portfolio Builder', desc: 'Turn a win into a ready-to-post LinkedIn update.' },
]

export default function Home() {
  const audience = [
    { id: 'students', label: 'Students & young professionals', content: (
      <div className="grid gap-8 md:grid-cols-2">
        <div><h3 className="text-2xl font-bold">Speak with confidence. Build a record you can show.</h3><p className="mt-3 text-muted">Free clubs, debates, mock interviews and live projects, from every stream and every city.</p>
          <div className="mt-6 flex flex-wrap gap-3"><Button to="/arena#circle">Find your circle</Button><Button to="/booth" variant="ghost">Try the Speaker Booth</Button></div></div>
        <Ticks items={PATHWAYS.students} />
      </div>) },
    { id: 'colleges', label: 'Colleges & institutions', content: (
      <div className="grid gap-8 md:grid-cols-2">
        <div><h3 className="text-2xl font-bold">Open an official InteractUp campus chapter.</h3><p className="mt-3 text-muted">Competitions, joint R&amp;D, campus live projects, internships, delegations and structured immersions in New Delhi.</p>
          <div className="mt-6 flex flex-wrap gap-3"><Button to="/partners">See chapter benefits</Button><Button to="/immersion" variant="ghost">University Immersion</Button></div></div>
        <Ticks items={['Campus competitions across disciplines', 'Joint research on skill workflows', 'Internship pathways matched to academics', 'International delegation exposure', '2–7 day Delhi immersion for cohorts of 20+']} />
      </div>) },
    { id: 'companies', label: 'Companies & brands', content: (
      <div className="grid gap-8 md:grid-cols-2">
        <div><h3 className="text-2xl font-bold">Reach youth. Run pan-India field projects.</h3><p className="mt-3 text-muted">Audits, market research, campus activations and managed competitions, executed by trained student teams in multiple cities.</p>
          <div className="mt-6 flex flex-wrap gap-3"><Button to="/partners#projects">Explore live projects</Button><Button href={waLink('Hello InteractUp, we would like to discuss a brand / corporate collaboration.')} variant="wa">Talk to the team</Button></div></div>
        <Ticks items={LIVE_PROJECTS.map((p) => p.title)} />
      </div>) },
    { id: 'community', label: 'Community & founders', content: (
      <div className="grid gap-8 md:grid-cols-2">
        <div><h3 className="text-2xl font-bold">Find peers, a co-founder, or your first stage.</h3><p className="mt-3 text-muted">Weekly peer check-ins, co-founder matching, invite-only Mind Nutrients batches and monthly international meets.</p>
          <div className="mt-6 flex flex-wrap gap-3"><Button to="/launchpad">Startup Launchpad</Button><Button href={LINKS.whatsappCommunity} variant="wa">Join WhatsApp</Button></div></div>
        <Ticks items={PATHWAYS.founders.concat(PATHWAYS.professionals.slice(0, 2))} />
      </div>) },
  ]
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-16 md:pt-24">
        <div aria-hidden className="pointer-events-none absolute -left-32 -top-40 h-[520px] w-[520px] rounded-full bg-[#5a3dff]/50 blur-[100px]" />
        <div aria-hidden className="pointer-events-none absolute -right-36 top-10 h-[460px] w-[460px] rounded-full bg-[#ff3d7a]/35 blur-[100px]" />
        <div className="relative mx-auto grid max-w-[1180px] items-center gap-14 px-6 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <p className="mb-4 inline-flex rounded-full border border-line-2 bg-white/5 px-3.5 py-1.5 text-xs text-muted">Free public speaking &amp; leadership community</p>
            <h1 className="text-5xl font-extrabold md:text-7xl">Find your voice.<br /><span className="grad-text">Build your circle.</span></h1>
            <p className="mt-6 max-w-xl text-lg text-muted">InteractUp brings students, working professionals and founders together to practise speaking, build careers and launch ideas, in campuses and online.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/arena#circle">Find your circle</Button>
              <Button href={LINKS.whatsappCommunity} variant="wa">Join official WhatsApp</Button>
              <Button href={LINKS.linkedin} variant="ghost">Follow on LinkedIn</Button>
            </div>
            <dl className="mt-10 flex flex-wrap gap-10">
              <div><dt className="text-sm text-faint">Members (claimed)</dt><dd className="font-[var(--font-display)] text-3xl font-bold">6,000+</dd></div>
              <div><dt className="text-sm text-faint">Campuses (claimed)</dt><dd className="font-[var(--font-display)] text-3xl font-bold">45+</dd></div>
              <div><dt className="text-sm text-faint">Initiatives</dt><dd className="font-[var(--font-display)] text-3xl font-bold">13</dd></div>
            </dl>
            <p className="mt-3 text-xs text-faint">Member and campus figures are InteractUp's own claims. An archived May 2026 announcement cites a 5,000-member milestone, so the numbers are not reconciled.</p>
          </div>
          <Link to="/booth" aria-label="Try the 30 second Speaker Booth" className="relative flex aspect-[1/1.05] flex-col justify-between overflow-hidden rounded-[1.625rem] border border-line-2 bg-gradient-to-br from-violet/25 to-rose/15 p-7 transition hover:-translate-y-1">
            <span className="self-start rounded-full border border-line-2 bg-ink/70 px-3.5 py-2 text-sm">🎙️ Live in the Speaker Booth</span>
            <div aria-hidden className="flex h-24 items-center gap-1.5">{Array.from({ length: 28 }).map((_, i) => <i key={i} className="grad-bg min-h-2 flex-1 rounded-md" style={{ animation: `eq ${1.2 + (i % 7) * 0.15}s ease-in-out ${i * 0.05}s infinite` }} />)}</div>
            <div><p className="font-[var(--font-display)] text-2xl font-bold leading-snug">Speak for 30 seconds. See exactly how you sound.</p><p className="mt-3 text-sm text-muted">Try it now →</p></div>
          </Link>
        </div>
      </section>

      <Section tone="alt">
        <Head eyebrow="Start here" title="Four doors, one community">Choose the entry point that matches you.</Head>
        <Tabs label="Audience entry points" tabs={audience} />
      </Section>

      <Section>
        <Head eyebrow="13 specialised initiatives" title="Everything InteractUp runs, in one place">From stage fear to startup funding. Each initiative is detailed on the Programs page.</Head>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {INITIATIVES.map((i) => (
            <Link key={i.n} to="/programs" className="group flex items-start gap-4 rounded-2xl border border-line bg-surface p-4 transition hover:border-line-2 hover:bg-surface-2">
              <span className="grad-bg grid h-9 w-9 shrink-0 place-items-center rounded-lg text-sm font-bold">{i.n}</span>
              <span><span className="block font-semibold">{i.title}</span><span className="text-sm text-faint">{i.tag}</span></span>
            </Link>))}
        </div>
        <div className="mt-8"><Button to="/programs" variant="ghost">Explore all programs →</Button></div>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Interactive tools" title="Don't just read about it. Try it.">Free, in-browser, and no account needed.</Head>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLS.map((t) => <Link key={t.to} to={t.to}><Card className="h-full"><div className="grid h-11 w-11 place-items-center rounded-xl bg-violet/15 text-xl" aria-hidden>{t.icon}</div><h3 className="mb-2 mt-4 text-lg font-semibold">{t.title}</h3><p className="text-sm text-muted">{t.desc}</p></Card></Link>)}
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div><Badge>New Delhi edition</Badge><h2 className="mt-4 text-3xl font-bold md:text-5xl">University Immersion Program</h2>
            <p className="mt-4 text-lg text-muted">A 2–7 day institutional programme for cohorts of 20+ students: simulations, workshops, market challenges, mind games and guided Delhi exposure.</p>
            <div className="mt-6 flex flex-wrap gap-3"><Button to="/immersion">Plan a cohort</Button></div></div>
          <Card><p className="text-sm text-faint">Starting from</p><p className="font-[var(--font-display)] text-5xl font-extrabold">₹3,000</p><p className="text-muted">per student per day. Final quotes vary with accommodation, custom workshops and industry visits.</p></Card>
        </div>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Questions" title="Public speaking, answered">The four questions people ask most.</Head>
        <Faq items={FAQ} />
        <p className="mt-6 text-sm text-faint">More: <Link className="text-mint underline" to="/contact">contact &amp; applications</Link></p>
      </Section>
    </>
  )
}
