import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import Prototype from '../components/Prototype'
// Only "Newcomer" is confirmed official. Other level names are ILLUSTRATIVE placeholders pending official ladder.
const LEVELS = [['Newcomer', 0], ['Level 2 (placeholder)', 2], ['Level 3 (placeholder)', 4], ['Level 4 (placeholder)', 7], ['Level 5 (placeholder)', 10]] as const
export default function Streak() {
  const [wins, setWins] = useState(0); const [level, setLevel] = useState(0); const [feed, setFeed] = useState<string[]>(['Welcome to the Streak Simulator! Win or lose matches to see the locked progress system in action.'])
  const lvlFor = (w: number) => LEVELS.reduce((a, [, min], i) => (w >= min ? i : a), 0)
  const win = () => { const w = wins + 1; const l = lvlFor(w); setWins(w); setFeed(f => [`Win! Streak ${w}.${l > level ? ' Level up: ' + LEVELS[l][0] : ''}`, ...f]); setLevel(l) }
  const lose = () => setFeed(f => [`Loss. Your level (${LEVELS[level][0]}) is saved. Your next win resumes at streak ${wins}.`, ...f])
  const reset = () => { setWins(0); setLevel(0); setFeed(['Simulator reset.']) }
  return (<><PageHeader eyebrow="Streak rewards ladder" title="Certificate streak system">Win soft-skill competitions, fluency debates, and active showcases to move up the ladder and claim verified achievement certificates.</PageHeader>
    <section className="section"><div className="container-page max-w-3xl">
      <ul className="mb-6 space-y-2 text-slate-300"><li><strong className="text-white">Pauses on loss:</strong> losing does not reset your rank; your level is saved.</li><li><strong className="text-white">Resume journey:</strong> your next victory picks up where your streak paused.</li><li><strong className="text-white">LinkedIn verification:</strong> every certificate includes a secure database verification ID for resumes and job applications.</li></ul>
      <Prototype>this simulator is illustrative. Only the "Newcomer" level name is confirmed from the official site; the other levels and win thresholds are placeholders until the official ladder is provided. No certificates are issued here.</Prototype>
      <div className="card"><p className="text-sm text-slate-400">Current level</p><p className="text-2xl font-bold text-white">{LEVELS[level][0]}</p><p className="mt-1 text-slate-300">Win streak: {wins}</p>
        <div className="mt-4 flex flex-wrap gap-3"><button className="btn-primary" onClick={win}>Win match</button><button className="btn-ghost" onClick={lose}>Lose match</button><button className="btn-ghost" onClick={reset}>Reset</button></div>
        <ul aria-live="polite" className="mt-6 max-h-56 space-y-1 overflow-auto text-sm text-slate-300">{feed.map((f, i) => <li key={i}>{f}</li>)}</ul></div>
    </div></section></>)
}
