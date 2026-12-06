import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Info, ExternalLink } from 'lucide-react'
import Reveal from './ui/Reveal'
import { testimonials, business } from '../data/businessData'
import { asset } from '../lib/asset'

function GoogleProfileLink() {
  if (business.googleProfileUrl) {
    return (
      <a
        href={business.googleProfileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline"
      >
        Read our Google reviews <ExternalLink className="h-4 w-4" />
      </a>
    )
  }
  return (
    <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
      <span
        className="btn border border-dashed border-white/25 text-steel cursor-not-allowed"
        aria-disabled="true"
        title="Add the Google Business Profile URL in src/data/businessData.js"
      >
        Google Business Profile
      </span>
      <span className="demo-tag">Link pending — add in businessData.js</span>
    </div>
  )
}

export default function Testimonials() {
  const [i, setI] = useState(0)
  const t = testimonials[i]
  const go = (d) => setI((v) => (v + d + testimonials.length) % testimonials.length)

  return (
    <section id="testimonials" className="bg-charcoal relative overflow-hidden py-24 lg:py-36">
      <img
        src={asset('/images/tx-gravel-sm.webp')}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[38%] object-cover opacity-25 lg:block"
      />
      <div className="from-charcoal via-charcoal/80 pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] bg-gradient-to-r to-transparent lg:block" />

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-steel">
              <span className="text-amber">08</span>Testimonials
            </p>
            <h2 className="display text-bone mt-5 text-[2.6rem] sm:text-6xl lg:text-[4rem]">Built on reliable partnerships.</h2>
            <p className="border-amber/60 text-steel mt-8 flex gap-3 border-l-2 pl-4 text-sm leading-relaxed">
              <Info className="text-amber mt-0.5 h-4 w-4 shrink-0" />
              Demonstration testimonials for layout purposes. They do not represent real customers or verified reviews —
              replace with genuine, permission-granted feedback.
            </p>
          </Reveal>

          <div className="lg:col-span-8 lg:pl-10">
            <div className="relative min-h-[360px] border-t border-white/10 pt-10 sm:min-h-[320px]">
              <span className="font-display text-amber absolute -top-2 right-0 text-[9rem] leading-none select-none" aria-hidden="true">
                &rdquo;
              </span>
              <AnimatePresence mode="wait">
                <motion.figure
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: [0.2, 0.7, 0.1, 1] }}
                  aria-live="polite"
                >
                  <span className="demo-tag">Demo testimonial</span>
                  <blockquote className="font-display text-bone mt-6 max-w-[24ch] text-[2.1rem] leading-[1.08] font-semibold uppercase sm:text-5xl">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span className="bg-slate font-display text-amber flex h-12 w-12 items-center justify-center border border-white/10 text-xl font-bold">
                      {t.role
                        .split(' ')
                        .map((w) => w[0])
                        .join('')
                        .slice(0, 2)}
                    </span>
                    <span>
                      <span className="text-bone block font-semibold">{t.role}</span>
                      <span className="text-steel block text-sm">
                        {t.org} · {t.location}
                      </span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex flex-col gap-8 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="text-bone hover:bg-amber hover:text-charcoal flex h-12 w-12 items-center justify-center border border-white/20 transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="text-bone hover:bg-amber hover:text-charcoal flex h-12 w-12 items-center justify-center border border-white/20 transition-colors"
                  aria-label="Next testimonial"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
                <div className="ml-2 flex gap-2" role="tablist" aria-label="Choose testimonial">
                  {testimonials.map((_, k) => (
                    <button
                      key={k}
                      type="button"
                      role="tab"
                      aria-selected={k === i}
                      aria-label={`Testimonial ${k + 1}`}
                      onClick={() => setI(k)}
                      className="flex h-11 items-center"
                    >
                      <span className={`block h-[3px] transition-all duration-500 ${k === i ? 'bg-amber w-10' : 'w-5 bg-white/25'}`} />
                    </button>
                  ))}
                </div>
              </div>
              <GoogleProfileLink />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
