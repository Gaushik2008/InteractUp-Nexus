import { Button, Card, Head, Section, Ticks } from '../components/ui'
import { MIND_NUTRIENT_TOPICS } from '../data/content'
import { LINKS } from '../lib/links'

export default function Launchpad() {
  return (
    <>
      <Section className="!pb-6">
        <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-mint">Startup Launchpad &amp; Mind Nutrients</p>
        <h1 className="max-w-3xl text-4xl font-extrabold md:text-6xl">Meet your co-founder. <span className="grad-text">Teach to learn.</span></h1>
      </Section>
      <Section className="!pt-4" id="launchpad">
        <div className="grid items-start gap-10 md:grid-cols-2">
          <div><Head eyebrow="Startup Launchpad" title="From rough idea to weekend showcase">Early feedback, co-founder matching and a pitching stage.</Head>
            <Button href={LINKS.startupForm}>Submit your pitch deck</Button><p className="mt-3 text-sm text-faint">Opens the official Google Form. To join, share a startup outline and the skills you need.</p></div>
          <div className="grid gap-4">
            <Card><h3 className="text-lg font-semibold">Weekly peer check-ins</h3><p className="mt-2 text-muted">Early feedback, launch roadblocks and building MVPs.</p></Card>
            <Card><h3 className="text-lg font-semibold">Co-founder matching</h3><p className="mt-2 text-muted">Based on complementary skills across engineering, medicine, law, design and business.</p></Card>
            <Card><h3 className="text-lg font-semibold">Venture pitching</h3><p className="mt-2 text-muted">Weekend showcases to pitch to peers.</p></Card>
          </div>
        </div>
      </Section>
      <Section tone="alt" id="mind-nutrients">
        <div className="grid items-start gap-10 md:grid-cols-2">
          <div><Head eyebrow="Mind Nutrients" title="Learn it, then teach it in 10 minutes">Weekly peer-learning batches of 6–7 members. Batches are invite-only.</Head><Button href={LINKS.mindNutrientsForm}>Apply for invite allocation</Button></div>
          <Card><h3 className="text-lg font-semibold">Topic areas</h3><Ticks items={MIND_NUTRIENT_TOPICS} /></Card>
        </div>
      </Section>
    </>
  )
}
