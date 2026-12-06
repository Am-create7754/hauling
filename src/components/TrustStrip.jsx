import Icon from './ui/Icon'
import Reveal from './ui/Reveal'
import { business, trustPoints } from '../data/businessData'

export default function TrustStrip() {
  const { usdot, mc } = business.credentials
  return (
    <section id="credentials" className="bg-charcoal relative border-b border-white/10" aria-label="Business credentials">
      <div className="hazard absolute inset-x-0 top-0 h-[3px] opacity-80" aria-hidden="true" />
      <div className="container-x">
        <ul className="grid grid-cols-1 border-white/10 sm:grid-cols-2 lg:grid-cols-4 lg:border-x">
          {trustPoints.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={i * 0.06}
              className={`group flex items-start gap-5 border-white/10 py-7 sm:px-6 lg:py-10 ${
                i > 0 ? 'border-t sm:border-t-0' : ''
              } ${i % 2 === 1 ? 'sm:border-l' : ''} ${i >= 2 ? 'sm:border-t lg:border-t-0' : ''} ${
                i > 0 ? 'lg:border-l' : ''
              }`}
            >
              <span className="text-amber group-hover:bg-amber group-hover:text-charcoal flex h-12 w-12 shrink-0 items-center justify-center border border-white/15 transition-colors duration-300">
                <Icon name={p.icon} className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="font-display text-bone text-[1.35rem] leading-tight font-bold tracking-wide uppercase">
                  {p.title}
                </h3>
                <p className="text-steel mt-1.5 text-sm leading-relaxed">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x font-label text-steel flex flex-col gap-3 py-4 text-[0.7rem] font-semibold tracking-[0.16em] uppercase sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>
              {usdot.label} <span className="text-bone">#{usdot.value}</span>
            </span>
            <span>
              {mc.label} <span className="text-bone">#{mc.value}</span>
            </span>
            {(usdot.isPlaceholder || mc.isPlaceholder) && <span className="demo-tag">Demo placeholder</span>}
          </div>
          <p className="text-steel/70 tracking-[0.1em] normal-case">
            Replace with the carrier&apos;s verified FMCSA registration numbers before launch.
          </p>
        </div>
      </div>
    </section>
  )
}
