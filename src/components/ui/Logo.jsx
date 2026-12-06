/** IronRidge emblem: hexagonal plate with a ridge line and haul-road baseline. */
export function Emblem({ className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M32 4 58 18.5v27L32 60 6 45.5v-27z" fill="#171A1D" stroke="#F5A623" strokeWidth="3.5" />
      <path d="M15 41l10-13.5 6.5 7.5 5.5-6.5L49 41" fill="none" stroke="#F5F4F0" strokeWidth="4" strokeLinejoin="miter" />
      <path d="M15 47.5h34" stroke="#F5A623" strokeWidth="3.5" />
    </svg>
  )
}

export default function Logo({ compact = false, tone = 'light' }) {
  const main = tone === 'light' ? 'text-bone' : 'text-charcoal'
  const sub = tone === 'light' ? 'text-steel' : 'text-charcoal/60'
  return (
    <span className="flex items-center gap-3">
      <Emblem className={compact ? 'h-9 w-9 transition-all duration-300' : 'h-11 w-11 transition-all duration-300'} />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.6rem] font-extrabold tracking-[0.06em] ${main}`}>IRONRIDGE</span>
        <span className={`font-label mt-[3px] text-[0.58rem] font-semibold tracking-[0.34em] ${sub}`}>
          HAULING &amp; TRANSPORT
        </span>
      </span>
    </span>
  )
}
