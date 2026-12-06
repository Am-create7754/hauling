import { ArrowUpRight, Phone } from 'lucide-react'
import Reveal from './ui/Reveal'
import { steps, business } from '../data/businessData'

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-amber text-charcoal relative overflow-hidden py-24 lg:py-32">
      {/* Faint topographic ridge lines echoing the emblem */}
      <svg
        className="text-charcoal/[0.07] pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        viewBox="0 0 1200 600"
        aria-hidden="true"
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <path
            key={i}
            d={`M0 ${380 + i * 26} L260 ${250 + i * 26} L420 ${340 + i * 26} L560 ${270 + i * 26} L820 ${420 + i * 26} L1200 ${300 + i * 26}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        ))}
      </svg>

      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow text-charcoal/80 before:bg-charcoal">
              <span className="text-charcoal">07</span>How It Works
            </p>
            <h2 className="display mt-5 text-[2.6rem] sm:text-6xl lg:text-[4.6rem]">Get your next haul moving.</h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:pb-2">
            <p className="text-charcoal/75 max-w-md text-[1.02rem] leading-relaxed">
              Three steps from first call to trucks on site. No portals, no runaround.
            </p>
          </Reveal>
        </div>

        <ol className="border-charcoal/25 mt-16 grid border-t lg:mt-20 lg:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal
              as="li"
              key={s.number}
              delay={i * 0.1}
              className={`border-charcoal/25 relative py-10 lg:px-10 lg:py-12 ${i > 0 ? 'border-t lg:border-t-0 lg:border-l' : ''} ${
                i === 0 ? 'lg:pl-0' : ''
              }`}
            >
              <span className="font-display block text-[6.5rem] leading-[0.8] font-extrabold tracking-tight lg:text-[8rem]">
                {s.number}
              </span>
              <h3 className="font-display mt-6 text-[2rem] leading-none font-bold uppercase">{s.title}</h3>
              <p className="text-charcoal/75 mt-4 max-w-sm leading-relaxed">{s.text}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="border-charcoal/25 flex flex-col gap-3 border-t pt-10 sm:flex-row">
          <a href="#quote" className="btn btn-dark">
            Start with step 01 <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href={business.phone.href} className="btn btn-outline-dark">
            <Phone className="h-4 w-4" /> Or call {business.phone.display}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
