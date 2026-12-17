import { useMemo, useState } from 'react'
import { Button, Callout, Head, Section, Field, inputCls } from '../components/ui'
import { LINKS } from '../lib/links'

/* ---------- Streak simulator ---------- */
// The official site shows only "Newcomer" at 0 wins. The ladder below is illustrative for the simulator.
const LADDER = [{ at: 0, name: 'Newcomer' }, { at: 1, name: 'Rising Speaker' }, { at: 3, name: 'Stage Regular' }, { at: 5, name: 'Debate Challenger' }, { at: 8, name: 'Circle Leader' }]

function Streak() {
  const [wins, setWins] = useState(0)
  const [paused, setPaused] = useState(false)
  const [feed, setFeed] = useState<string[]>(['Simulator ready. Win a round to start your streak.'])
  const level = [...LADDER].reverse().find((l) => wins >= l.at)!
  const next = LADDER.find((l) => l.at > wins)
  const log = (m: string) => setFeed((f) => [m, ...f].slice(0, 20))
  const win = () => { const w = wins + 1; setWins(w); setPaused(false); const up = LADDER.find((l) => l.at === w); log(`Win #${w}. Streak ${paused ? 'resumed' : 'continues'}.${up ? ` Level up: ${up.name}!` : ''}`) }
  const lose = () => { setPaused(true); log('Round lost. Your rank is safe and the streak is paused until your next win.') }
  const reset = () => { setWins(0); setPaused(false); setFeed(['Simulator reset.']) }
  return (
    <div className="rounded-[1.625rem] border border-line-2 bg-gradient-to-b from-surface-2 to-surface p-7">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm text-faint">Current level</p><p className="font-[var(--font-display)] text-3xl font-extrabold">{level.name}</p></div><div className="text-right"><p className="text-sm text-faint">Win streak</p><p className="font-[var(--font-display)] text-3xl font-extrabold">{wins}{paused && <span className="ml-2 align-middle text-sm font-semibold text-amber">paused</span>}</p></div></div>
      <div className="my-5 h-2.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={wins} aria-valuemax={next?.at ?? wins} aria-label="Progress to next level"><i className="grad-bg block h-full transition-all" style={{ width: next ? `${(wins / next.at) * 100}%` : '100%' }} /></div>
      <p className="text-sm text-muted">{next ? `${next.at - wins} more win${next.at - wins > 1 ? 's' : ''} to ${next.name}` : 'Top of the illustrative ladder.'}</p>
      <div className="mt-5 flex flex-wrap gap-3"><Button onClick={win}>Win</Button><Button variant="ghost" onClick={lose}>Lose</Button><Button variant="ghost" onClick={reset}>Reset</Button></div>
      <ul className="mt-5 grid max-h-52 gap-2 overflow-auto" aria-live="polite">{feed.map((f, i) => <li key={i} className="rounded-xl border border-line bg-ink px-3.5 py-2.5 text-sm text-muted">{f}</li>)}</ul>
    </div>
  )
}

/* ---------- LinkedIn builder ---------- */
const WINS = [
  { id: 'debate', label: 'Completed a weekly fluency debate session', verb: 'completed a weekly fluency debate session with InteractUp' },
  { id: 'cert', label: 'Unlocked a verified Streak Rewards certificate', verb: 'unlocked a Streak Rewards certificate at InteractUp' },
  { id: 'case', label: 'Solved a corporate case study casing challenge', verb: 'solved a corporate case-study challenge with InteractUp' },
  { id: 'wellness', label: 'Shared a wellness milestone in Connect Circle', verb: 'shared a wellness milestone in an InteractUp Connect Circle' },
  { id: 'pitch', label: 'Pitched a co-created startup idea at a hub', verb: 'pitched a co-created startup idea at an InteractUp hub' },
]
function Linkedin() {
  const [id, setId] = useState(WINS[0].id)
  const [line, setLine] = useState('')
  const [post, setPost] = useState('')
  const [copied, setCopied] = useState(false)
  const gen = () => {
    const w = WINS.find((x) => x.id === id)!
    setPost(`I recently ${w.verb}.\n\n${line.trim() ? `The highlight: ${line.trim()}\n\n` : ''}What stuck with me is that confidence is built in small, repeated reps, with people who cheer you on.\n\nIf you want a free place to practise speaking and leadership, take a look at @InteractUp.\n\n#PublicSpeaking #Leadership #InteractUp #StudentCommunity`)
    setCopied(false)
  }
  const copy = async () => { try { await navigator.clipboard.writeText(post); setCopied(true) } catch { setCopied(false) } }
  return (
    <div className="grid gap-5 rounded-[1.625rem] border border-line-2 bg-surface p-7">
      <Field label="Choose an accomplishment"><select value={id} onChange={(e) => setId(e.target.value)} className={inputCls}>{WINS.map((w) => <option key={w.id} value={w.id}>{w.label}</option>)}</select></Field>
      <Field label="Describe your win in one sentence (optional)"><input value={line} onChange={(e) => setLine(e.target.value)} maxLength={160} className={inputCls} /></Field>
      <div><Button onClick={gen}>Generate post</Button></div>
      {post && <div className="rise"><textarea readOnly value={post} rows={9} className="w-full rounded-xl border border-line-2 bg-ink p-4 text-sm" aria-label="Generated post" /><div className="mt-3 flex items-center gap-3"><Button variant="ghost" onClick={copy}>Copy post content</Button><span aria-live="polite" className="text-sm text-mint">{copied ? 'Copied!' : ''}</span></div></div>}
    </div>
  )
}

/* ---------- Find Your Circle quiz ---------- */
const PROFILE = [
  ['Undergraduate student (all streams)', ['Core Student Community', 'Fluency & Weekend Sessions']],
  ['Postgraduate or specialised degree', ['Core Student Community', 'Mind Nutrients']],
  ['Early-stage founder', ['Start-Up Group', 'Blueprint Syndicate']],
  ['General corporate professional', ['InteractUp Professionals', 'InspireTalk (Leadership)']],
  ['Creative writer, actor or artist', ['Theatre Group', 'Fluency & Weekend Sessions']],
] as const
const PRIORITY = [
  ['Impromptu speaking and stage fear', ['Fluency & Weekend Sessions', 'Theatre Group', 'Connect Circle']],
  ['Personal branding and LinkedIn', ['LinkedIn Personal Branding', 'InteractUp Professionals']],
  ['Mental wellness and friendships', ['Connect Circle', 'InteractUp Social']],
  ['Structured problem-solving and casework', ['Live Projects', 'Mind Nutrients']],
  ['Pitching startups and raising funds', ['Start-Up Group', 'Blueprint Syndicate']],
] as const
const COMMIT = [
  ['Highly consistent', 'Weekly meetings'], ['Flexible', 'Bi-weekly workshops and panels'], ['Casual', 'Weekend debates and open DMs'],
] as const

function Quiz() {
  const [step, setStep] = useState(0)
  const [a, setA] = useState<number[]>([])
  const q = [
    { t: 'Which best describes your profile?', o: PROFILE.map((p) => p[0]) },
    { t: 'What is your top upskilling priority?', o: PRIORITY.map((p) => p[0]) },
    { t: 'How much weekly commitment suits you?', o: COMMIT.map((c) => `${c[0]} (${c[1].toLowerCase()})`) },
  ]
  const result = useMemo(() => {
    if (a.length < 3) return null
    const picks = [...PRIORITY[a[1]][1], ...PROFILE[a[0]][1]]
    return { picks: [...new Set(picks)].slice(0, 4), cadence: COMMIT[a[2]][1] }
  }, [a])
  const pick = (i: number) => { setA([...a, i]); setStep(step + 1) }
  return (
    <div className="rounded-[1.625rem] border border-line-2 bg-surface p-7">
      {!result ? (
        <div className="rise" key={step}>
          <p className="text-sm text-faint">Question {step + 1} of 3</p>
          <div className="my-3 h-2 overflow-hidden rounded-full bg-white/10"><i className="grad-bg block h-full transition-all" style={{ width: `${(step / 3) * 100}%` }} /></div>
          <h3 className="text-xl font-semibold">{q[step].t}</h3>
          <div className="mt-4 grid gap-2.5">{q[step].o.map((o, i) => <button key={o} onClick={() => pick(i)} className="rounded-xl border border-line-2 bg-ink px-4 py-3.5 text-left transition hover:border-violet hover:bg-violet/10">{o}</button>)}</div>
        </div>
      ) : (
        <div className="rise">
          <h3 className="text-2xl font-bold">Your circle matches</h3>
          <ul className="mt-4 grid gap-3">{result.picks.map((p) => <li key={p} className="rounded-xl border border-line bg-ink p-4 font-semibold">{p}</li>)}</ul>
          <p className="mt-4 text-muted">Suggested rhythm: <strong className="text-fg">{result.cadence}</strong>.</p>
          <div className="mt-5 flex flex-wrap gap-3"><Button href={LINKS.whatsappCommunity} variant="wa">Join the WhatsApp community</Button><Button variant="ghost" onClick={() => { setA([]); setStep(0) }}>Restart quiz</Button></div>
          <p className="mt-4 text-xs text-faint">Matches use our own mapping from your answers to the 13 official initiatives. The official site also lists matched “active peers”; those are member data and are not shown here.</p>
        </div>
      )}
    </div>
  )
}

export default function Arena() {
  return (
    <>
      <Section className="!pb-6">
        <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-mint">Streak Arena &amp; Circle matches</p>
        <h1 className="max-w-3xl text-4xl font-extrabold md:text-6xl">Progress that <span className="grad-text">forgives a bad day.</span></h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">Certificate streaks, a LinkedIn post builder and a quiz that points you to the right InteractUp circle.</p>
      </Section>
      <Section className="!pt-4" id="streak">
        <div className="grid items-start gap-10 md:grid-cols-2">
          <div><Head eyebrow="Certificate streak system" title="Losses never reset your rank">After a loss your next win resumes where the streak paused. Every certificate carries a verification ID.</Head>
            <Callout title="Prototype.">The official page shows only the “Newcomer” level, so the other level names here are illustrative. Real certificates and verification IDs come from InteractUp.</Callout></div>
          <Streak />
        </div>
      </Section>
      <Section tone="alt" id="linkedin">
        <div className="grid items-start gap-10 md:grid-cols-2"><Head eyebrow="LinkedIn Portfolio Builder" title="Turn a win into a post">Pick an accomplishment, add one sentence, generate and copy.</Head><Linkedin /></div>
      </Section>
      <Section id="circle">
        <div className="grid items-start gap-10 md:grid-cols-2"><Head eyebrow="Find your perfect circle" title="Three questions, a shortlist">Tell us who you are, what you want to improve and how much time you have.</Head><Quiz /></div>
      </Section>
    </>
  )
}
