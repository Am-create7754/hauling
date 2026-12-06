import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Picture from './ui/Picture'
import Reveal from './ui/Reveal'
import ServiceDrawer from './ServiceDrawer'
import { services, business } from '../data/businessData'

export default function Services() {
  const [active, setActive] = useState(0)
  const [drawer, setDrawer] = useState(null)
  const current = services[active]

  return (
    <section id="services" className="bg-bone text-charcoal relative py-24 lg:py-36">
      <div className="container-x">
        <SectionHeading
          tone="light"
          index="01"
          label="Services"
          title={
            <>
              Hauling solutions that keep your project <span className="text-amber-deep">moving.</span>
            </>
          }
          intro="From construction materials to site transportation, we help keep your operation on schedule."
        />

        {/* Desktop: editorial index + feature panel */}
        <div className="mt-16 hidden gap-12 lg:mt-24 lg:grid lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <ol className="border-charcoal/15 border-t" role="tablist" aria-label="Services">
              {services.map((s, i) => {
                const on = i === active
                return (
                  <li key={s.id} className="border-charcoal/15 border-b">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={on}
                      aria-controls="service-panel"
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                      className="group relative flex w-full items-start gap-6 py-6 text-left"
                    >
                      <span
                        className={`bg-amber absolute top-0 left-0 h-[3px] transition-all duration-500 ${on ? 'w-full' : 'w-0'}`}
                      />
                      <span
                        className={`font-label pt-1.5 text-xs font-bold tracking-[0.2em] transition-colors ${
                          on ? 'text-amber-deep' : 'text-charcoal/40'
                        }`}
                      >
                        {s.number}
                      </span>
                      <span className="flex-1">
                        <span
                          className={`font-display block text-[2rem] leading-none font-bold uppercase transition-colors xl:text-[2.3rem] ${
                            on ? 'text-charcoal' : 'text-charcoal/45 group-hover:text-charcoal/80'
                          }`}
                        >
                          {s.title}
                        </span>
                        <span
                          className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                            on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <span className="overflow-hidden">
                            <span className="text-charcoal/65 block pt-3 text-[0.95rem] leading-relaxed">{s.short}</span>
                          </span>
                        </span>
                      </span>
                      <ArrowRight
                        className={`mt-2 h-5 w-5 shrink-0 transition-all duration-300 ${
                          on ? 'text-charcoal translate-x-0 opacity-100' : 'text-charcoal/30 -translate-x-2 opacity-0'
                        }`}
                      />
                    </button>
                  </li>
                )
              })}
            </ol>
            <p className="text-charcoal/60 mt-8 text-sm leading-relaxed">
              Not sure what your project needs?{' '}
              <a href={business.phone.href} className="text-charcoal link-underline font-semibold">
                Talk to dispatch — {business.phone.display}
              </a>
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="sticky top-28">
              <div id="service-panel" role="tabpanel" className="bg-charcoal relative aspect-[5/4] overflow-hidden">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={current.id}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: [0.2, 0.7, 0.1, 1] }}
                  >
                    <Picture
                      src={current.image}
                      alt={current.alt}
                      sizes="(min-width: 1024px) 56vw, 100vw"
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute top-0 left-0 flex items-center gap-3 p-6">
                  <span className="bg-amber text-charcoal font-label px-2.5 py-1 text-[0.68rem] font-bold tracking-[0.2em]">
                    {current.number} / 06
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-8 xl:p-10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.4 }}
                    >
                      <h3 className="display text-bone text-5xl xl:text-6xl">{current.title}</h3>
                      <p className="text-bone/80 mt-4 max-w-xl leading-relaxed">{current.description}</p>
                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <button type="button" onClick={() => setDrawer(current)} className="btn btn-primary">
                          Learn More <Plus className="h-4 w-4" />
                        </button>
                        <span className="font-label text-bone/60 ml-2 text-[0.7rem] font-semibold tracking-[0.18em] uppercase">
                          Ideal for · <span className="text-bone/90">{current.idealFor}</span>
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Mobile / tablet: one lead feature, then compact image rows (2-col grid on tablet) */}
        <ul className="mt-12 grid gap-x-6 sm:grid-cols-2 lg:hidden">
          {services.map((s, i) => {
            const lead = i === 0
            return (
              <Reveal
                as="li"
                key={s.id}
                className={lead ? 'mb-8 sm:col-span-2' : 'border-charcoal/12 border-t sm:border-t-0 sm:pb-10'}
              >
                <button
                  type="button"
                  onClick={() => setDrawer(s)}
                  className={`group w-full text-left ${lead ? 'block' : 'flex items-center gap-4 py-4 sm:block sm:py-0'}`}
                >
                  <div
                    className={`relative shrink-0 overflow-hidden ${
                      lead ? 'aspect-[16/10]' : 'aspect-square w-24 sm:aspect-[4/3] sm:w-full'
                    }`}
                  >
                    <Picture
                      src={s.image}
                      alt={s.alt}
                      sizes={lead ? '100vw' : '(min-width: 640px) 50vw, 96px'}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span
                      className={`bg-amber text-charcoal font-label absolute top-0 left-0 px-2 py-0.5 text-[0.62rem] font-bold tracking-[0.2em] ${
                        lead ? '' : 'sm:px-2.5 sm:py-1'
                      }`}
                    >
                      {s.number}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className={`display ${lead ? 'mt-5 text-[2.2rem]' : 'text-[1.55rem] sm:mt-5 sm:text-[2rem]'}`}>{s.title}</h3>
                    <p className={`text-charcoal/65 mt-1.5 leading-relaxed ${lead ? '' : 'line-clamp-2 text-sm sm:text-base'}`}>
                      {s.short}
                    </p>
                    <span
                      className={`font-label text-charcoal border-amber mt-3 inline-flex items-center gap-2 border-b-2 pb-1 text-[0.72rem] font-bold tracking-[0.18em] uppercase ${
                        lead ? 'mt-4' : 'hidden sm:inline-flex'
                      }`}
                    >
                      Learn more <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  {!lead && <ArrowRight className="text-charcoal/40 h-5 w-5 shrink-0 sm:hidden" />}
                </button>
              </Reveal>
            )
          })}
        </ul>
      </div>

      <ServiceDrawer service={drawer} onClose={() => setDrawer(null)} />
    </section>
  )
}
