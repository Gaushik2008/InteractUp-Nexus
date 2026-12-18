export default function Logo({ size = 44, text = true, className = '' }: { size?: number; text?: boolean; className?: string }) {
  return (<span className={`flex items-center gap-2.5 ${className}`}>
    <img src="/logo.png" alt="InteractUp" width={size} height={size} className="shrink-0 bg-white object-contain ring-1 ring-white/30" style={{ width: size, height: size }} />
    {text && <span className="cond text-2xl !text-slate-100">Interact<span className="text-accent-400">Up</span></span>}
  </span>)
}
