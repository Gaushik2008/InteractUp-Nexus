export default function Logo({ size = 44, text = true, className = '' }: { size?: number; text?: boolean; className?: string }) {
  return (<span className={`flex items-center gap-2.5 ${className}`}>
    <img src="/logo.png" alt="InteractUp" width={size} height={size} className="shrink-0 rounded-xl bg-white object-contain ring-1 ring-white/20" style={{ width: size, height: size }} />
    {text && <span className="font-display text-lg font-extrabold tracking-tight text-white">INTERACT<span className="text-accent-400">UP</span></span>}
  </span>)
}
