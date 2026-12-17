import { Link } from 'react-router-dom'
import { useTitle } from '../hooks'
export default function NotFound() {
  useTitle('Page not found')
  return (<section className="section"><div className="container-page max-w-xl text-center"><p className="eyebrow">404</p><h1 className="mt-3 text-4xl font-extrabold">We couldn't find that page</h1><p className="mt-3 text-slate-300">The link may be old or mistyped.</p><div className="mt-6 flex justify-center gap-3"><Link className="btn-primary" to="/">Back to home</Link><Link className="btn-ghost" to="/contact">Contact us</Link></div></div></section>)
}
