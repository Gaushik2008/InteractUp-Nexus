import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import Prototype from '../components/Prototype'
const PRESETS = ['Completed weekly Fluency Debate Session', 'Unlocked verified Streak Rewards Certificate', 'Solved a corporate case study casing challenge', 'Shared a wellness milestone in Connect Circle', 'Pitched a co-created startup idea at Hub']
export default function LinkedInBuilder() {
  const [preset, setPreset] = useState(PRESETS[0]); const [win, setWin] = useState(''); const [post, setPost] = useState(''); const [copied, setCopied] = useState(false)
  const gen = () => { setCopied(false); setPost(`${preset.charAt(0).toUpperCase() + preset.slice(1)}.\n\n${win.trim() ? win.trim() + '\n\n' : ''}What I took away: consistency beats perfection. Showing up every week is how confidence gets built.\n\nGrateful to the @InteractUp community for the practice and the push.\n\n#InteractUp #PublicSpeaking #Leadership #Growth`) }
  const copy = async () => { try { await navigator.clipboard.writeText(post); setCopied(true) } catch { setCopied(false) } }
  return (<><PageHeader eyebrow="Personal branding" title="LinkedIn portfolio builder">Turn your upskilling streaks and weekly wins into a ready-to-edit post.</PageHeader>
    <section className="section"><div className="container-page max-w-3xl"><Prototype>posts are generated from simple templates written for this concept, not InteractUp's original copy. Nothing is sent anywhere; review before posting.</Prototype>
      <div className="card space-y-4">
        <div><label htmlFor="p" className="text-sm font-semibold text-white">Select your accomplishment</label><select id="p" value={preset} onChange={e => setPreset(e.target.value)} className="mt-1 w-full rounded-lg border border-white/15 bg-ink-900 p-2 text-white">{PRESETS.map(p => <option key={p}>{p}</option>)}</select></div>
        <div><label htmlFor="w" className="text-sm font-semibold text-white">Describe your win in 1 sentence</label><input id="w" maxLength={200} value={win} onChange={e => setWin(e.target.value)} className="mt-1 w-full rounded-lg border border-white/15 bg-ink-900 p-2 text-white" /></div>
        <button className="btn-primary" onClick={gen}>Generate post</button>
        {post && <><pre className="whitespace-pre-wrap rounded-lg bg-ink-900 p-4 text-sm text-slate-200">{post}</pre><button className="btn-ghost" onClick={copy}>Copy post</button>{copied && <span role="status" className="ml-3 text-sm text-mint-400">Copied!</span>}</>}
      </div></div></section></>)
}
