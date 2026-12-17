import { LINKS } from '../content/site'
import { Button, Notice, PageHero, Section } from '../components/ui'

export default function Community() {
  return (
    <>
      <PageHero
        eyebrow="Community, participants & founders"
        title="Pitch it. Practise it. Find your people."
        intro="Join the community, apply to peer-learning circles and put a startup idea in front of others."
      >
        <Button href={LINKS.whatsappCommunity}>Join the WhatsApp community</Button>
      </PageHero>
      <Section eyebrow="Applications" title="Apply directly">
        <div className="grid gap-5 md:grid-cols-2">
          <a href={LINKS.startupForm} target="_blank" rel="noopener noreferrer" className="rounded-[var(--radius-card)] bg-saffron p-8 transition hover:-translate-y-1">
            <h3 className="font-display text-2xl">Startup Co-Founder / Pitch Deck</h3>
            <p className="mt-2">Opens the official Google Form.</p>
          </a>
          <a href={LINKS.mindNutrientsForm} target="_blank" rel="noopener noreferrer" className="rounded-[var(--radius-card)] bg-teal p-8 text-paper transition hover:-translate-y-1">
            <h3 className="font-display text-2xl">Mind Nutrients</h3>
            <p className="mt-2">Invite-only peer learning. Opens the official Google Form.</p>
          </a>
        </div>
        <div className="mt-6"><Notice>Form links are taken from the organisation's own pages; they have not been test-submitted.</Notice></div>
      </Section>
    </>
  )
}
