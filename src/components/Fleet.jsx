import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Picture from './ui/Picture'
import Reveal from './ui/Reveal'
import { fleet } from '../data/businessData'
import { asset } from '../lib/asset'

export default function Fleet() {
  const [i, setI] = useState(0)
  const unit = fleet[i]
  const go = (d) => setI((v) => (v + d + fleet.length) % fleet.length)

  return (
    <section id="fleet" className="bg-coal grid-texture relative overflow-hidden py-24 lg:py-36">
      <div className="container-x">
        <SectionHeading
          index="02"
          label="Our Fleet"
          title={
            <>
              The equipment
              <br className="hidden sm:block" /> to get it done.
            </>
          }
          intro="Matched to the load, the site and the schedule. Every truck is selected for the material and access on your job."
        />

        <div className="mt-14 grid gap-0 border border-white/10 lg:mt-20 lg:grid-cols-12">
          {/* Stage image */}
          <div className="bg-charcoal relative aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:col-span-8 lg:aspect-auto lg:min-h-[560px]">
            <AnimatePresence initial={false}>
              <motion.div
                key={unit.id}
                className="absolute inset-0"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.2, 0.7, 0.1, 1] }}
              >
                <Picture
                  src={unit.image}
                  alt={unit.alt}
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
            <span
              className="font-display pointer-events-none absolute -bottom-6 left-4 text-[9rem] leading-none font-extrabold text-transparent sm:text-[13rem]"
              style={{ WebkitTextStroke: '1.5px rgba(245,244,240,0.45)' }}
              aria-hidden="true"
            >
              0{i + 1}
            </span>
            <div className="absolute right-4 bottom-4 flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                className="bg-charcoal/80 text-bone hover:bg-amber hover:text-charcoal flex h-12 w-12 items-center justify-center border border-white/15 backdrop-blur transition-colors"
                aria-label="Previous vehicle"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="bg-charcoal/80 text-bone hover:bg-amber hover:text-charcoal flex h-12 w-12 items-center justify-center border border-white/15 backdrop-blur transition-colors"
                aria-label="Next vehicle"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Spec sheet */}
          <div className="bg-charcoal flex flex-col border-t border-white/10 lg:col-span-4 lg:border-t-0 lg:border-l">
            <AnimatePresence mode="wait">
              <motion.div
                key={unit.id}
                className="flex flex-1 flex-col p-6 sm:p-8 xl:p-10"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                aria-live="polite"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-label text-amber text-[0.7rem] font-bold tracking-[0.22em] uppercase">
                    {unit.category}
                  </span>
                  <span className="demo-tag">Sample specs</span>
                </div>
                <h3 className="display text-bone mt-4 text-[2.6rem] xl:text-5xl">{unit.name}</h3>
                <p className="text-steel mt-4 leading-relaxed">{unit.description}</p>

                <dl className="mt-8 border-t border-white/10">
                  {unit.specs.map((s) => (
                    <div key={s.label} className="flex items-baseline justify-between gap-6 border-b border-white/10 py-3.5">
                      <dt className="font-label text-steel text-[0.7rem] font-semibold tracking-[0.18em] uppercase">
                        {s.label}
                      </dt>
                      <dd className="text-bone text-right text-[0.95rem] font-medium tabular-nums">{s.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-steel/70 mt-4 text-xs leading-relaxed">
                  Demonstration figures only. Actual capacity depends on truck configuration, material weight and legal
                  load limits — confirm with the operator&apos;s fleet records.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Selector */}
        <div className="-mx-5 mt-px overflow-x-auto px-5 sm:mx-0 sm:px-0" role="tablist" aria-label="Fleet categories">
          <div className="grid min-w-[720px] grid-cols-4 border-x border-b border-white/10">
            {fleet.map((f, k) => {
              const on = k === i
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setI(k)}
                  className={`group relative flex items-center gap-4 p-4 text-left transition-colors ${
                    k > 0 ? 'border-l border-white/10' : ''
                  } ${on ? 'bg-slate' : 'hover:bg-white/[0.03]'}`}
                >
                  <span className={`bg-amber absolute top-0 left-0 h-[3px] transition-all duration-500 ${on ? 'w-full' : 'w-0'}`} />
                  <span className="relative h-14 w-20 shrink-0 overflow-hidden">
                    <img
                      src={asset(`${f.image}-sm.webp`)}
                      alt=""
                      loading="lazy"
                      className={`h-full w-full object-cover transition-all duration-500 ${on ? '' : 'opacity-60 grayscale group-hover:opacity-90'}`}
                    />
                  </span>
                  <span>
                    <span className="font-label text-steel block text-[0.65rem] font-bold tracking-[0.2em]">0{k + 1}</span>
                    <span
                      className={`font-display block text-lg leading-tight font-bold uppercase ${on ? 'text-bone' : 'text-bone/60'}`}
                    >
                      {f.name}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <Reveal className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 md:flex-row md:items-center">
          <p className="font-display text-bone max-w-2xl text-3xl leading-tight font-semibold uppercase sm:text-4xl">
            Not sure which truck fits your job? <span className="text-steel">We&apos;ll match it for you.</span>
          </p>
          <a href="#quote" className="btn btn-primary shrink-0">
            Discuss Your Hauling Requirements <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
