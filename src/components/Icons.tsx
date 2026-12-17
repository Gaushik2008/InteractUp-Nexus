const P: Record<string, string> = {
  student: 'M12 3 2 8l10 5 8-4v6h2V8L12 3Zm-6 9.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-3.5l-6 3-6-3Z',
  college: 'M3 21V9l9-6 9 6v12h-6v-6H9v6H3Z',
  partner: 'M10 4h4a2 2 0 0 1 2 2v1h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4V6a2 2 0 0 1 2-2Zm0 2v1h4V6h-4Z',
  community: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 20c0-3.3 3.1-6 7-6s7 2.7 7 6H2Zm15-5c3 0 5 1.8 5 4h-4c0-1.5-.4-2.9-1-4Z',
  mic: 'M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2Z',
  arrow: 'M5 12h12m-5-6 6 6-6 6',
  spark: 'm12 2 2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2Z',
  check: 'm5 12 5 5 9-10',
}
export default function Icon({ name, className = 'h-5 w-5' }: { name: keyof typeof P | string; className?: string }) {
  const stroke = name === 'arrow' || name === 'check'
  return <svg aria-hidden viewBox="0 0 24 24" className={className} fill={stroke ? 'none' : 'currentColor'} stroke={stroke ? 'currentColor' : 'none'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={P[name] || P.spark} /></svg>
}
