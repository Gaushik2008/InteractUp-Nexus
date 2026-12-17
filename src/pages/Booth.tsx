import { useEffect, useRef, useState } from 'react'
import { Button, Callout, Section } from '../components/ui'

// Prompts below are sample prompts written for this prototype; the official topic bank was not accessible.
const TOPICS = [
  'Should phones be allowed in classrooms?', 'The best advice I never followed', 'If I could redesign one thing in my city',
  'Why failure is underrated', 'Is social media making us more or less social?', 'One skill every student should learn before graduating',
  'A small habit that changed my week', 'What does leadership mean to you?', 'Should internships always be paid?', 'The case for learning in public',
]
const FILLERS = /\b(um+|uh+|erm|you know|i mean|basically|literally|kind of|sort of|actually|like)\b/gi
const STOP = new Set('the a an and or of to in is it that this for on with as be are was i you we they should would could what why how one more'.split(' '))
const SECONDS = 30

interface Result { fluency: number; relevance: number; wpm: number; fillers: number; words: number }

export function scoreSpeech(text: string, topic: string, seconds: number): Result {
  const words = (text.toLowerCase().match(/[a-z']+/g) ?? [])
  const wpm = seconds > 0 ? Math.round((words.length / seconds) * 60) : 0
  const fillers = (text.match(FILLERS) ?? []).length
  const keys = topic.toLowerCase().match(/[a-z']+/g)?.filter((w) => !STOP.has(w) && w.length > 3) ?? []
  const hit = keys.filter((k) => words.some((w) => w.startsWith(k.slice(0, Math.max(4, k.length - 2))))).length
  const relevance = keys.length ? Math.round((hit / keys.length) * 100) : 0
  const paceScore = wpm === 0 ? 0 : Math.max(0, 100 - Math.abs(wpm - 135) * 0.9)
  const fillerRate = words.length ? fillers / words.length : 0
  const fluency = Math.round(Math.max(0, Math.min(100, paceScore * 0.6 + (1 - Math.min(1, fillerRate * 8)) * 40)))
  return { fluency, relevance, wpm, fillers, words: words.length }
}

type Phase = 'idle' | 'running' | 'done'

export default function Booth() {
  const [topic, setTopic] = useState(TOPICS[0])
  const [phase, setPhase] = useState<Phase>('idle')
  const [left, setLeft] = useState(SECONDS)
  const [transcript, setTranscript] = useState('')
  const [typed, setTyped] = useState('')
  const [res, setRes] = useState<Result | null>(null)
  const [err, setErr] = useState('')
  const [mic, setMic] = useState<'unknown' | 'ready' | 'denied'>('unknown')
  const canvas = useRef<HTMLCanvasElement>(null)
  const refs = useRef<{ stream?: MediaStream; ctx?: AudioContext; raf?: number; rec?: any; timer?: number; text: string }>({ text: '' })

  const speechSupported = typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)

  const cleanup = () => {
    const r = refs.current
    if (r.timer) clearInterval(r.timer)
    if (r.raf) cancelAnimationFrame(r.raf)
    try { r.rec?.stop() } catch { /* already stopped */ }
    r.stream?.getTracks().forEach((t) => t.stop())
    r.ctx?.close().catch(() => undefined)
    refs.current = { text: refs.current.text }
  }
  useEffect(() => cleanup, [])

  const newTopic = () => setTopic(TOPICS[Math.floor(Math.random() * TOPICS.length)])

  const finish = (spoken: string, seconds: number) => {
    cleanup(); setRes(scoreSpeech(spoken, topic, seconds)); setPhase('done')
  }

  const start = async () => {
    setErr(''); setTranscript(''); setRes(null); refs.current.text = ''
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      setMic('ready'); refs.current.stream = stream
      const ctx = new AudioContext(); refs.current.ctx = ctx
      const an = ctx.createAnalyser(); an.fftSize = 128
      ctx.createMediaStreamSource(stream).connect(an)
      const data = new Uint8Array(an.frequencyBinCount)
      const draw = () => {
        const c = canvas.current; if (!c) return
        const g = c.getContext('2d')!; const w = (c.width = c.clientWidth * 2), h = (c.height = c.clientHeight * 2)
        an.getByteFrequencyData(data); g.clearRect(0, 0, w, h)
        const bw = w / data.length
        data.forEach((v, i) => { const bh = Math.max(4, (v / 255) * h); g.fillStyle = '#8b6cff'; g.fillRect(i * bw + 2, (h - bh) / 2, bw - 4, bh) })
        refs.current.raf = requestAnimationFrame(draw)
      }
      draw()
    } catch { setMic('denied'); setErr('Microphone access was blocked. You can still type or paste what you would say below and get the same scorecard.'); return }
    if (speechSupported) {
      const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      const rec = new SR(); rec.continuous = true; rec.interimResults = true; rec.lang = 'en-IN'
      rec.onresult = (e: any) => { let t = ''; for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript + ' '; refs.current.text = t; setTranscript(t) }
      rec.onerror = () => setErr('Live transcription hit an error. The timer will still run; you can paste text afterwards.')
      refs.current.rec = rec; try { rec.start() } catch { /* ignore */ }
    }
    setPhase('running'); setLeft(SECONDS)
    let n = SECONDS
    refs.current.timer = window.setInterval(() => { n -= 1; setLeft(n); if (n <= 0) finish(refs.current.text, SECONDS) }, 1000)
  }

  const stopEarly = () => finish(refs.current.text, Math.max(1, SECONDS - left))
  const scoreTyped = () => { setRes(scoreSpeech(typed, topic, SECONDS)); setPhase('done'); setTranscript(typed) }
  const share = () => res && window.open(`https://wa.me/?text=${encodeURIComponent(`I just did the InteractUp 30-second Speaker Booth challenge. Fluency ${res.fluency}, relevance ${res.relevance}%, ${res.wpm} wpm, ${res.fillers} filler words.`)}`, '_blank', 'noopener')

  return (
    <>
      <Section className="!pb-6">
        <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-mint">Speaker Booth</p>
        <h1 className="max-w-3xl text-4xl font-extrabold md:text-6xl">30 seconds. <span className="grad-text">One topic.</span> Instant feedback.</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">Get an impromptu topic, speak for 30 seconds and see your pace, filler words and topic relevance.</p>
      </Section>
      <Section className="!pt-4">
        <div className="mx-auto max-w-3xl rounded-[1.625rem] border border-line-2 bg-gradient-to-b from-surface-2 to-surface p-6 md:p-9">
          <div className="flex items-center justify-between text-sm text-muted"><span>Microphone: {mic === 'ready' ? '✅ ready' : mic === 'denied' ? '⛔ blocked' : 'asks when you start'}</span><button onClick={newTopic} disabled={phase === 'running'} className="rounded-full border border-line-2 px-3.5 py-1.5 hover:text-fg disabled:opacity-40">New topic ↻</button></div>
          <p className="my-6 rounded-2xl border border-dashed border-line-2 p-6 text-center font-[var(--font-display)] text-2xl font-bold leading-snug md:text-3xl" aria-live="polite">{topic}</p>

          {phase !== 'done' && (
            <div className="grid justify-items-center gap-5">
              <div role="timer" aria-label={`${left} seconds left`} className="grid h-40 w-40 place-items-center rounded-full" style={{ background: `conic-gradient(#3df0c4 ${((SECONDS - left) / SECONDS) * 100}%, rgba(255,255,255,.08) 0)` }}>
                <div className="grid h-[8.4rem] w-[8.4rem] place-items-center rounded-full bg-surface font-[var(--font-display)] text-5xl font-extrabold">{left}</div>
              </div>
              <canvas ref={canvas} className="h-20 w-full rounded-2xl bg-black/30" aria-hidden />
              {phase === 'idle' ? <Button onClick={start}>🎙️ Start challenge</Button> : <Button onClick={stopEarly} variant="ghost">Stop and score</Button>}
            </div>
          )}

          {phase === 'running' && <div className="mt-6 min-h-[72px] rounded-xl border border-line bg-ink p-4 text-sm text-muted" aria-live="off"><span className="text-xs uppercase tracking-wider text-faint">Live transcript</span><p className="mt-1">{speechSupported ? transcript || 'Listening…' : 'Live transcription is not supported in this browser (Chrome and Edge work best). Your speech is not recorded; paste a summary afterwards for scoring.'}</p></div>}

          {phase === 'done' && res && (
            <div className="rise">
              <h2 className="text-center text-2xl font-bold">Speech completed</h2>
              <div className="my-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                {([['Fluency', res.fluency], ['Relevance', `${res.relevance}%`], ['Pace (wpm)', res.wpm], ['Filler words', res.fillers]] as const).map(([k, v]) => <div key={k} className="rounded-2xl border border-line bg-ink p-4 text-center"><b className="block font-[var(--font-display)] text-3xl">{v}</b><span className="text-[.7rem] uppercase tracking-wider text-faint">{k}</span></div>)}
              </div>
              <div className="rounded-xl border border-line bg-ink p-4 text-sm text-muted"><span className="text-xs uppercase tracking-wider text-faint">Transcript ({res.words} words)</span><p className="mt-1">{transcript || 'No transcript captured.'}</p></div>
              <div className="mt-6 flex flex-wrap justify-center gap-3"><Button variant="wa" onClick={share}>Share on WhatsApp</Button><Button variant="ghost" onClick={() => { setPhase('idle'); setRes(null); setLeft(SECONDS); newTopic() }}>Try again</Button></div>
            </div>
          )}
          {err && <div className="mt-5"><Callout>{err}</Callout></div>}

          {phase === 'idle' && (
            <details className="mt-7 rounded-2xl border border-line bg-ink p-4">
              <summary className="cursor-pointer text-sm font-semibold text-muted">No microphone? Type or paste your answer instead</summary>
              <textarea value={typed} onChange={(e) => setTyped(e.target.value)} rows={4} className="mt-3 w-full rounded-xl border border-line-2 bg-surface p-3 text-sm" aria-label="Typed answer" />
              <div className="mt-3"><Button variant="ghost" onClick={scoreTyped} disabled={!typed.trim()}>Score my text (assumes 30 s)</Button></div>
            </details>
          )}
        </div>
        <div className="mx-auto mt-8 max-w-3xl"><Callout title="How scoring works.">This is a prototype that runs entirely in your browser; audio and text never leave your device. Pace is words per minute (ideal band around 110–160). Filler words counts hesitations such as “um”, “you know” and “basically”. Relevance is the share of topic keywords you mentioned. Fluency blends pace and filler density. The official site's exact formulas are not published, so these are our own transparent approximations. Topics here are sample prompts, not the official topic bank.</Callout></div>
      </Section>
    </>
  )
}
