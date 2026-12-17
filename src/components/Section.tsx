export default function Section({ eyebrow, title, children, alt }: { eyebrow?: string; title: string; children: React.ReactNode; alt?: boolean }) {
  return (<section className={`section ${alt ? 'bg-ink-900' : ''}`}><div className="container-page">{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2 className="mt-2 text-2xl font-bold md:text-3xl">{title}</h2><div className="mt-8">{children}</div></div></section>)
}
