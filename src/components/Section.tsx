import Reveal from './Reveal'
export default function Section({ eyebrow, title, children, alt, id }: { eyebrow?: string; title: string; children: React.ReactNode; alt?: boolean; id?: string }) {
  return (<section id={id} className={`section ${alt ? 'border-y border-white/5 bg-ink-900/70' : ''}`}><div className="container-page"><Reveal>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2 className="mt-2 text-2xl font-bold md:text-3xl">{title}</h2><div className="mt-8">{children}</div></Reveal></div></section>)
}
