import Icon from './ui/Icon'
import Picture from './ui/Picture'
import Reveal from './ui/Reveal'
import { differentiators } from '../data/businessData'

export default function WhyChooseUs() {
  return (
    <section id="why" className="bg-slate relative overflow-hidden">
      <div className="grid lg:grid-cols-12">
        {/* Full-bleed photograph */}
        <div className="relative min-h-[420px] lg:col-span-5 lg:min-h-full">
          <Picture
            src="/images/why-lineup"
            alt="Row of heavy-duty trucks lined up in a yard"
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-black/40" />
          <div className="absolute bottom-0 left-0 p-6 sm:p-10">
            <p className="font-label text-bone/70 text-[0.68rem] font-bold tracking-[0.22em] uppercase">The IronRidge standard</p>
            <p className="font-display text-bone mt-2 text-4xl leading-none font-bold uppercase sm:text-5xl">
              Show up.
              <br />
              Haul right.
              <br />
              <span className="text-amber">Call back.</span>
            </p>
          </div>
        </div>

        <div className="px-5 py-20 sm:px-10 lg:col-span-7 lg:px-16 lg:py-32 xl:px-24">
          <Reveal>
            <p className="eyebrow text-steel">
              <span className="text-amber">04</span>Why IronRidge
            </p>
            <h2 className="display text-bone mt-5 text-[2.5rem] sm:text-6xl lg:text-[4.2rem]">
              More than a hauling service. <span className="text-steel">A partner you can count on.</span>
            </h2>
          </Reveal>

          <ol className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2">
            {differentiators.map((d, i) => (
              <Reveal as="li" key={d.title} delay={i * 0.07} className="bg-slate group relative p-7 sm:p-8">
                <span className="bg-amber absolute top-0 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full" />
                <div className="flex items-center justify-between">
                  <span className="text-amber flex h-11 w-11 items-center justify-center border border-white/15">
                    <Icon name={d.icon} className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="font-display text-bone/15 text-5xl font-bold">0{i + 1}</span>
                </div>
                <h3 className="font-display text-bone mt-6 text-[1.7rem] leading-none font-bold uppercase">{d.title}</h3>
                <p className="text-steel mt-3 text-[0.95rem] leading-relaxed">{d.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
