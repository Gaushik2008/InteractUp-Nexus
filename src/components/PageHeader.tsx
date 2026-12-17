export default function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (<section className="section border-b border-white/5"><div className="container-page max-w-3xl"><p className="eyebrow">{eyebrow}</p><h1 className="mt-3 text-4xl font-extrabold md:text-5xl">{title}</h1>{children && <p className="mt-4 text-lg text-slate-300">{children}</p>}</div></section>)
}
