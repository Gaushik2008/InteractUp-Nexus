import { Button, Callout, Card, Head, Section } from '../components/ui'

const MEMBER = ['Leaderboard and appreciation points', 'Appreciation tasks and claims', 'Peer appreciation and confidential ratings', 'Personal logs, warnings and accountability records', 'Career Vault (offer letter and tenure certificates)']
const ADMIN = ['Points and demerit management', 'Warning issuance', 'Role and passcode administration']

export default function Member() {
  return (
    <>
      <Section className="!pb-6">
        <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-mint">Team login &amp; member portal</p>
        <h1 className="max-w-3xl text-4xl font-extrabold md:text-6xl">Member features are <span className="grad-text">gated by design.</span></h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">The original site includes a member portal and an admin console. This public prototype deliberately contains neither a login form nor any controls, credentials or records.</p>
      </Section>
      <Section className="!pt-4">
        <div className="grid gap-5 md:grid-cols-2">
          <Card><h3 className="text-xl font-semibold">Member portal (planned)</h3><ul className="mt-3 grid gap-2 text-muted">{MEMBER.map((m) => <li key={m}>• {m}</li>)}</ul></Card>
          <Card><h3 className="text-xl font-semibold">Administration (planned, role-protected)</h3><ul className="mt-3 grid gap-2 text-muted">{ADMIN.map((m) => <li key={m}>• {m}</li>)}</ul></Card>
        </div>
        <div className="mt-8"><Callout title="Not connected to a backend.">Nothing here is live. A production version needs server-side authentication, role-based access control, hashed credentials, audit logs and private storage for personal records. See docs/ARCHITECTURE.md for the proposed design.</Callout></div>
        <div className="mt-8"><Head title="Need access?" /><Button to="/contact">Contact the InteractUp team</Button></div>
      </Section>
    </>
  )
}
