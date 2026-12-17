import { LIVE_PROJECTS, LINKS } from '../content/site'
import { Button, Notice, PageHero, Section } from '../components/ui'

export default function Partners() {
  return (
    <>
      <PageHero
        eyebrow="Companies, brands & partners"
        title="Reach and work with a young, active community."
        intro="InteractUp runs field projects and collaborations across Indian cities for companies and brands."
      >
        <Button href={LINKS.whatsappContact}>Start a conversation</Button>
      </PageHero>
      <Section eyebrow="Live project tracks" title="What we can run with you">
        <ul className="grid gap-4 md:grid-cols-3">
          {LIVE_PROJECTS.map((p) => (
            <li key={p} className="rounded-[var(--radius-card)] border border-ink/10 bg-white p-6 font-display text-xl">{p}</li>
          ))}
        </ul>
        <div className="mt-6"><Notice>Scope, pricing and case details for each track are not yet transcribed from the official site.</Notice></div>
      </Section>
    </>
  )
}
