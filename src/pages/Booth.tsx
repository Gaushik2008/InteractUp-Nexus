import { useEffect, useRef, useState } from 'react'
import PageHeader from '../components/PageHeader'
import Prototype from '../components/Prototype'

// Topics are illustrative placeholders (original topic list not available).
const TOPICS = ['Is social media making us lonelier?', 'Describe your dream campus.', 'Should exams be open-book?', 'Pitch a product that does not exist yet.', 'What does leadership mean to you?', 'Is failing early a good thing?']
const FILLERS = ['um', 'uh', 'like', 'you know', 'basically', 'actually', 'so', 'right']
type Result = { wpm: number; fillers: number; relevance: number; fluency: number; text: string }

export default function Booth() {
  const [topic, setTopic] = useState('')
  const [left, setLeft] = useState(30)
  const [running, setRunning] = useState(false)
  const [text, setText] = useState('')
  const [result, setResult] = useState<Result | null>(null)
  const [micErr, setMicErr] = useState('')
  const canvas = useRef<HTMLCanvasElement>(null)
  const rec = useRef<any>(null); const stream = useRef<MediaStream | null>(null); const raf = useRef(0); const ctx = useRef<AudioContext | null>(null)
  const textRef = useRef(''); const topicRef = useRef('')
  const SR = typeof window !== 'undefined' ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition : null

  const finish = () => {
    rec.current?.stop?.(); stream.current?.getTracks().forEach(t => t.stop()); cancelAnimationFrame(raf.current); ctx.current?.close().catch(() => {})
    setRunning(false)
    const t = textRef.current.trim(); const words = t ? t.split(/\s+/) : []
    const low = ' ' + t.toLowerCase() + ' '
    const fillers = FILLERS.reduce((n, f) => n + (low.split(' ' + f + ' ').length - 1), 0)
    const wpm = Math.round(words.length * 2)
    const keys = topicRef.current.toLowerCase().replace(/[^a-z ]/g, '').split(' ').filter(w => w.length > 4)
    const hits = keys.filter(k => low.includes(k)).length
    const relevance = keys.length ? Math.round((hits / keys.length) * 100) : 0
    const fluency = Math.max(0, Math.min(100, words.length ? Math.round(100 - fillers * 8 - Math.abs(wpm - 130) * 0.3) : 0))
    setResult({ wpm, fillers, relevance, fluency, text: t })
  }

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setLeft(l => { if (l <= 1) { clearInterval(id); setTimeout(finish, 0); return 0 } return l - 1 }), 1000)
    return () => clearInterval(id)
  }, [running])
  useEffect(() => () => { stream.current?.getTracks().forEach(t => t.stop()); cancelAnimationFrame(raf.current) }, [])

  const start = async () => {
    const t = TOPICS[Math.floor(Math.random() * TOPICS.length)]
    setTopic(t); topicRef.current = t; setResult(null); setText(''); textRef.current = ''; setLeft(30); setMicErr('')
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true }); stream.current = s
      const ac = new AudioContext(); ctx.current = ac; const an = ac.createAnalyser(); an.fftSize = 128; ac.createMediaStreamSource(s).connect(an)
      const data = new Uint8Array(an.frequencyBinCount)
      const draw = () => { const c = canvas.current; if (!c) return; const g = c.getContext('2d')!; an.getByteFrequencyData(data); g.clearRect(0, 0, c.width, c.height); const w = c.width / data.length; data.forEach((v, i) => { g.fillStyle = '#7c9bff'; const h = (v / 255) * c.height; g.fillRect(i * w, c.height - h, w - 2, h) }); raf.current = requestAnimationFrame(draw) }
      draw()
    } catch { setMicErr('Microphone unavailable. You can still type your speech below once the timer ends.') }
    if (SR) { const r = new SR(); r.continuous = true; r.interimResults = true; r.lang = 'en-IN'
      r.onresult = (e: any) => { let out = ''; for (let i = 0; i < e.results.length; i++) out += e.results[i][0].transcript + ' '; textRef.current = out; setText(out) }
      r.start(); rec.current = r }
    setRunning(true)
  }

  return (<>
    <PageHeader eyebrow="Stage anxiety annihilator" title="The 30-second speaker booth">Get a spontaneous topic, speak for 30 seconds, and see a quick diagnostic.</PageHeader>
    <section className="section"><div className="container-page max-w-3xl">
      <Prototype>runs entirely in your browser (microphone and speech recognition, where your browser supports it). Nothing is uploaded or saved. Topics and scoring are simple placeholder estimates, not InteractUp's official scoring.</Prototype>
      <div className="card">
        <p className="text-sm text-slate-400">Your impromptu topic</p>
        <p className="mt-1 text-xl font-bold text-white">{topic || 'Press start to get a topic.'}</p>
        <p className="mt-4 font-display text-5xl font-extrabold text-accent-400" aria-live="off">{left}s</p>
        <canvas ref={canvas} width={600} height={80} className="mt-4 w-full rounded bg-ink-900" aria-hidden />
        {!SR && <p className="mt-3 text-sm text-slate-400">Live transcription isn't supported in this browser; type what you said after the timer.</p>}
        {micErr && <p role="alert" className="mt-3 text-sm text-accent-400">{micErr}</p>}
        <div className="mt-4 flex gap-3">
          <button className="btn-primary" disabled={running} onClick={start}>{result ? 'Try again' : 'Start 30s challenge'}</button>
          {running && <button className="btn-ghost" onClick={finish}>Stop now</button>}
        </div>
        <p className="mt-4 text-sm text-slate-400">Live transcript</p>
        <textarea aria-label="Transcript" className="mt-1 w-full rounded-lg border border-white/15 bg-ink-900 p-3 text-white" rows={3} value={text} onChange={e => { setText(e.target.value); textRef.current = e.target.value }} placeholder="Your words will appear here…" />
        {!running && text && !result && <button className="btn-ghost mt-3" onClick={finish}>Evaluate</button>}
      </div>
      {result && <div className="card mt-6"><h2 className="text-xl font-bold">Your up-skilling diagnostic</h2>
        <dl className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[['Fluency score', result.fluency + '/100'], ['Topic relevance', result.relevance + '%'], ['Pace (WPM)', String(result.wpm)], ['Filler words', String(result.fillers)]].map(([a, b]) => <div key={a}><dt className="text-xs text-slate-400">{a}</dt><dd className="font-display text-2xl font-bold text-white">{b}</dd></div>)}
        </dl>
        {!result.text && <p className="mt-3 text-sm text-slate-400">No speech was captured, so scores are zero.</p>}
      </div>}
    </div></section></>)
}
