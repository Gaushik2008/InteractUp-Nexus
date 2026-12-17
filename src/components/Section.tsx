import Reveal from './Reveal'
export default function Section({ eyebrow, title, children, alt, id }: { eyebrow?: string; title: string; children: React.ReactNode; alt?: boolean; id?: string }) {
  return (<section id={id} className={`section ${alt ? 'border-y border-white/15 bg-ink-900' : ''}`}><div className="container-page"><Reveal>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2 className="mt-3 text-[clamp(2rem,4.6vw,3.6rem)]">{title}</h2><div className="mt-10">{children}</div></Reveal></div></section>)
}
