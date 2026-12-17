import { INITIATIVES, LIVE_PROJECTS } from '../content/site'
import { Notice, PageHero, Section } from '../components/ui'

export default function Programmes() {
  return (
    <>
      <PageHero
        eyebrow="Programmes"
        title="Thirteen initiatives. Six live-project tracks."
        intro="Everything InteractUp runs, in one place."
      />
      <Section title="The 13 initiatives">
        <ol className="grid gap-4 md:grid-cols-2">
          {INITIATIVES.map((i) => (
            <li key={i.id} className="flex gap-4 rounded-[var(--radius-card)] border border-ink/10 bg-white p-6">
              <span className="font-display text-3xl text-saffron-deep">{String(i.id).padStart(2, '0')}</span>
              <div>
                <h3 className="font-display text-xl">{i.name}</h3>
                {i.note && <p className="mt-1 text-sm text-muted">{i.note}</p>}
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-6"><Notice>Full descriptions are pending transcription from the official site (see docs/CONTENT_INVENTORY.md).</Notice></div>
      </Section>
      <Section dark title="Live-project categories">
        <ol className="grid gap-3 md:grid-cols-2">
          {LIVE_PROJECTS.map((p, n) => (
            <li key={p} className="rounded-xl border border-paper/20 px-5 py-4"><span className="mr-3 text-saffron">{n + 1}</span>{p}</li>
          ))}
        </ol>
      </Section>
    </>
  )
}
