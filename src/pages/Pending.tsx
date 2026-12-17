import { LINKS } from '../content/site'
import { Button, Notice, PageHero, Section } from '../components/ui'

const COPY = {
  announcements: {
    eyebrow: 'Announcements',
    title: 'Announcements and newsletters',
    intro: 'Dated announcements will live here as an archive, not as live offers.',
    note: 'Content not yet imported: the announcements feed on the official site has not been inspected in full.',
  },
  committee: {
    eyebrow: 'National Core Committee',
    title: 'The volunteers who run InteractUp',
    intro: 'Profiles and historical tenures will be listed here.',
    note: 'Directory not yet imported. The official site describes long-term benefits for committee members (including a profit-share fund). Terms and funding are not published, so they are deliberately not presented here as guaranteed.',
  },
  portal: {
    eyebrow: 'Member portal',
    title: 'Members sign in here',
    intro: 'Leaderboard, appreciation tasks and peer feedback are members-only.',
    note: 'Not connected to a backend. A real sign-in, role-based access and server-side admin controls are required before this goes live. No credentials or admin controls are ever shown on public pages.',
  },
  notfound: {
    eyebrow: '404',
    title: 'This page does not exist',
    intro: 'Try the navigation above.',
    note: '',
  },
} as const

export default function Pending({ kind }: { kind: keyof typeof COPY }) {
  const c = COPY[kind]
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro}>
        {kind === 'portal' && <Button href={LINKS.whatsappContact}>Contact the team</Button>}
      </PageHero>
      {c.note && (
        <Section>
          <Notice tone="warn">{c.note}</Notice>
        </Section>
      )}
    </>
  )
}
