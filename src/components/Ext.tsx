export default function Ext({ href, children, kind = 'primary' }: { href: string; children: React.ReactNode; kind?: 'primary' | 'ghost' }) {
  return <a className={kind === 'primary' ? 'btn-primary' : 'btn-ghost'} href={href} target="_blank" rel="noreferrer noopener">{children}</a>
}
