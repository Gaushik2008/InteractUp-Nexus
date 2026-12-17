import { useReveal } from '../hooks'
export default function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const r = useReveal<HTMLDivElement>(); return <div ref={r} className={`reveal ${className}`}>{children}</div>
}
