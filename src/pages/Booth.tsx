import { useEffect, useRef, useState } from 'react'
import { Notice, PageHero, Section } from '../components/ui'

const PROMPTS = [
  'Describe a failure that taught you something.',
  'Should students be allowed to use phones in class?',
  'Explain your favourite idea to a ten-year-old.',
  'What makes a good leader?',
]
const FILLERS = ['um', 'uh', 'like', 'basically', 'actually', 'you know', 'so', 'right']
const DURATION = 30

type SR = {
  continuous: boolean
  interimResults: boolean
  lang: string
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null
  start: () => void
  stop: () => void
}
type SRCtor = new () => SR

function score(text: string, prompt: string) {
  const words = text.toLowerCase().match(/[a-z']+/g) ?? []
  const joined = ' ' + words.join(' ') + ' '
  const fillers = FILLERS.reduce((n, f) => n + (joined.split(` ${f} `).length - 1), 0)
  const wpm = Math.round((words.length / DURATION) * 60)
  const keys = (prompt.toLowerCase().match(/[a-z]{5,}/g) ?? [])
  const hit = keys.filter((k) => joined.includes(k.slice(0, 5))).length
  return { words: words.length, fillers, wpm, relevance: keys.length ? Math.round((hit / keys.length) * 100) : 0 }
}

export default function Booth() {
  const [prompt, setPrompt] = useState(PROMPTS[0])
  const [state, setState] = useState<'idle' | 'recording' | 'done' | 'error'>('idle')
  const [left, setLeft] = useState(DURATION)
  const [text, setText] = useState('')
  const [msg, setMsg] = useState('')
  const canvas = useRef<HTMLCanvasElement>(null)
  const stopAll = useRef<() => void>(() => {})
  const transcript = useRef('')

  useEffect(() => () => stopAll.current(), [])

  async function start() {
    setMsg('')
    const Ctor = ((window as unknown as { SpeechRecognition?: SRCtor; webkitSpeechRecognition?: SRCtor }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: SRCtor }).webkitSpeechRecognition) as SRCtor | undefined
    let stream: MediaStream
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch {
      setState('error'); setMsg('Microphone access was blocked. Allow it in your browser and try again.'); return
    }
    transcript.current = ''
    setText(''); setLeft(DURATION); setState('recording')

    const ctx = new AudioContext()
    const an = ctx.createAnalyser(); an.fftSize = 256
    ctx.createMediaStreamSource(stream).connect(an)
    const buf = new Uint8Array(an.frequencyBinCount)
    let raf = 0
    const draw = () => {
      const c = canvas.current
      if (c) {
        const g = c.getContext('2d')!
        an.getByteFrequencyData(buf)
        g.clearRect(0, 0, c.width, c.height)
        g.fillStyle = '#f2a31b'
        const w = c.width / buf.length
        buf.forEach((v, i) => { const h = (v / 255) * c.height; g.fillRect(i * w, c.height - h, w - 1, h) })
      }
      raf = requestAnimationFrame(draw)
    }
    draw()

    let rec: SR | null = null
    if (Ctor) {
      rec = new Ctor(); rec.continuous = true; rec.interimResults = false; rec.lang = 'en-IN'
      rec.onresult = (e) => { transcript.current = Array.from(e.results).map((r) => r[0].transcript).join(' ') }
      try { rec.start() } catch { /* already started */ }
    }

    let remaining = DURATION
    const timer = setInterval(() => { remaining -= 1; setLeft(remaining); if (remaining <= 0) finish() }, 1000)
    let ended = false
    function finish() {
      if (ended) return
      ended = true
      clearInterval(timer); cancelAnimationFrame(raf)
      rec?.stop(); stream.getTracks().forEach((t) => t.stop()); void ctx.close()
      setTimeout(() => {
        setText(transcript.current)
        setState('done')
        if (!Ctor) setMsg('Speech transcription is not supported in this browser, so no scorecard is possible. Try Chrome or Edge.')
      }, 400)
    }
    stopAll.current = finish
  }

  const s = score(text, prompt)
  return (
    <>
      <PageHero eyebrow="Speaker Booth" title="30 seconds. One prompt. Instant feedback." intro="Record yourself speaking, then see pace, filler words and topic relevance." />
      <Section>
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <label htmlFor="prompt" className="text-sm font-semibold">Choose a prompt</label>
            <select id="prompt" value={prompt} disabled={state === 'recording'} onChange={(e) => setPrompt(e.target.value)} className="mt-2 w-full rounded-lg border border-ink/20 bg-white px-3 py-3">
              {PROMPTS.map((p) => <option key={p}>{p}</option>)}
            </select>
            <p className="mt-6 font-display text-3xl" aria-live="off">{prompt}</p>
            <div className="mt-6 flex items-center gap-4">
              {state !== 'recording' ? (
                <button onClick={start} className="rounded-full bg-saffron px-6 py-3 text-sm font-semibold hover:bg-[#ffb73f]">
                  {state === 'done' ? 'Try again' : 'Start recording'}
                </button>
              ) : (
                <button onClick={() => stopAll.current()} className="rounded-full bg-vermilion px-6 py-3 text-sm font-semibold text-white">Stop early</button>
              )}
              <span className="font-display text-3xl tabular-nums" role="timer" aria-label="seconds left">{left}s</span>
            </div>
          </div>
          <div className="rounded-[var(--radius-card)] bg-ink p-6 text-paper">
            <canvas ref={canvas} width={480} height={120} className="w-full rounded-lg bg-ink-soft" aria-hidden />
            {state === 'done' && s.words > 0 && (
              <dl className="mt-5 grid grid-cols-2 gap-4" aria-live="polite">
                <div><dt className="text-sm text-paper/60">Pace</dt><dd className="font-display text-3xl">{s.wpm} WPM</dd></div>
                <div><dt className="text-sm text-paper/60">Filler words</dt><dd className="font-display text-3xl">{s.fillers}</dd></div>
                <div><dt className="text-sm text-paper/60">Words spoken</dt><dd className="font-display text-3xl">{s.words}</dd></div>
                <div><dt className="text-sm text-paper/60">Prompt relevance</dt><dd className="font-display text-3xl">{s.relevance}%</dd></div>
              </dl>
            )}
            {state === 'done' && s.words === 0 && !msg && <p className="mt-5">No speech was detected. Try again closer to the microphone.</p>}
            {msg && <p className="mt-5 text-sm text-saffron" role="alert">{msg}</p>}
            {state === 'idle' && <p className="mt-5 text-sm text-paper/60">Your scorecard appears here.</p>}
          </div>
        </div>
        <div className="mt-10">
          <Notice>
            Prototype. Audio stays in your browser and is never uploaded. Transcription uses your browser's speech recognition (support varies). Scoring is a simple heuristic of our own, not the official InteractUp algorithm: pace is words per minute over {DURATION}s, relevance is keyword overlap with the prompt.
          </Notice>
        </div>
      </Section>
    </>
  )
}
