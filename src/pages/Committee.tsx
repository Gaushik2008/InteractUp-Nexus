import { Link } from 'react-router-dom'
import { Badge, Button, Callout, Card, Head, Section } from '../components/ui'
import { COMMITTEE_BENEFITS, DEMERIT_POLICY } from '../data/content'
import { waLink } from '../lib/links'

export default function Committee() {
  return (
    <>
      <Section className="!pb-6">
        <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-mint">National Core Committee</p>
        <h1 className="max-w-3xl text-4xl font-extrabold md:text-6xl">Lead the community. <span className="grad-text">Earn your record.</span></h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">A directory of student and alumni leaders with defined tenures, appreciation points and an accountability framework.</p>
        <div className="mt-7"><Button href={waLink('Hello InteractUp, I would like to volunteer for the National Core Committee. Is there space, and how does Round 1 of selection work?')} variant="wa">Volunteer via WhatsApp</Button></div>
      </Section>
      <Section tone="alt">
        <Head eyebrow="Directory" title="Profiles and tenures">Committee rosters and historical tenures are marked “under curation” on the official site. Member profiles are not published here until InteractUp supplies them with consent.</Head>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{['Current tenure', 'Previous tenures', 'Alumni', 'Role titles'].map((t) => <div key={t} className="grid aspect-[4/3] place-items-center rounded-2xl border border-dashed border-line-2 p-4 text-center text-sm text-faint">{t}<br />under curation</div>)}</div>
      </Section>
      <Section id="vault">
        <Head eyebrow="Career Vault" title="Executive honors and privileges">Benefits as described by InteractUp. Items marked for review are claims whose funding, audit or legal terms are not published; they are not guarantees.</Head>
        <div className="grid gap-5 md:grid-cols-2">
          {COMMITTEE_BENEFITS.map((b) => <Card key={b.title}><div className="flex items-start justify-between gap-3"><h3 className="text-lg font-semibold">{b.title}</h3>{b.flag && <Badge tone="amber">Claim · needs review</Badge>}</div><p className="mt-2 text-muted">{b.note}</p></Card>)}
        </div>
      </Section>
      <Section tone="alt" id="accountability">
        <Head eyebrow="Accountability policy" title="Demerits and appreciation points">Demerits are tracked separately from appreciation points and reduce them at escalating multipliers.</Head>
        <div className="overflow-x-auto rounded-2xl border border-line"><table className="w-full text-left text-sm"><thead><tr className="border-b border-line"><th className="p-4 font-[var(--font-display)]">Demerit range</th><th className="p-4 font-[var(--font-display)]">Effect</th></tr></thead><tbody>{DEMERIT_POLICY.map((r) => <tr key={r.range} className="border-b border-line last:border-0"><td className="p-4 text-fg">{r.range}</td><td className="p-4 text-muted">{r.effect}</td></tr>)}</tbody></table></div>
        <ul className="mt-6 grid gap-2 text-muted"><li>• Members file daily tracker updates.</li><li>• Leave needs 2–3 days' advance notice.</li><li>• Demerits can be appealed to the Admin, President or Secretary.</li></ul>
        <div className="mt-8"><Callout title="Member portal.">Leaderboards, appreciation tasks and claims, peer appreciation, confidential ratings and personal logs are member-only and live in the <Link className="underline" to="/member">gated member portal</Link>, not on this public page.</Callout></div>
      </Section>
    </>
  )
}
