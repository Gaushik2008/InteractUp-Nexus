import { INITIATIVES, LIVE_PROJECTS, LINKS } from '../content/site'
import { Button, Notice, PageHero, Section } from '../components/ui'

export default function Students() {
  const student = INITIATIVES.filter((i) => [1, 2, 3, 5, 6, 7, 8].includes(i.id))
  return (
    <>
      <PageHero
        eyebrow="Students & young professionals"
        title="Practise out loud. Build in public."
        intro="Free speaking practice, domain circles, live projects and personal-branding support."
      >
        <Button to="/booth">Try the Speaker Booth</Button>
        <Button to="/circle-finder" variant="ghost">Find your circle</Button>
      </PageHero>
      <Section eyebrow="Initiatives" title="Where you can plug in">
        <ul className="grid gap-4 md:grid-cols-3">
          {student.map((i) => (
            <li key={i.id} className="rounded-[var(--radius-card)] border border-ink/10 bg-white p-6">
              <h3 className="font-display text-xl">{i.name}</h3>
              {i.note && <p className="mt-2 text-sm text-muted">{i.note}</p>}
            </li>
          ))}
        </ul>
        <div className="mt-6"><Notice>Detailed descriptions for each initiative are being transcribed from the official site.</Notice></div>
      </Section>
      <Section dark eyebrow="Live projects" title="Real fieldwork, six tracks.">
        <ul className="grid gap-3 md:grid-cols-2">
          {LIVE_PROJECTS.map((p) => (
            <li key={p} className="rounded-xl border border-paper/20 px-5 py-4">{p}</li>
          ))}
        </ul>
        <div className="mt-8"><Button href={LINKS.whatsappContact}>Ask about live projects</Button></div>
      </Section>
    </>
  )
}
