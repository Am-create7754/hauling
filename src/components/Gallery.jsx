import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, X, Maximize2 } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Picture from './ui/Picture'
import Reveal from './ui/Reveal'
import { gallery } from '../data/businessData'
import { asset } from '../lib/asset'

// Editorial layout map (desktop 12-col, 120px rows). Mobile uses a simpler 2-col rhythm.
const layout = [
  'lg:col-span-4 lg:row-span-4',
  'lg:col-span-8 lg:row-span-2',
  'lg:col-span-4 lg:row-span-2',
  'lg:col-span-4 lg:row-span-2',
  'lg:col-span-5 lg:row-span-2',
  'lg:col-span-3 lg:row-span-2',
  'lg:col-span-4 lg:row-span-4',
  'lg:col-span-4 lg:row-span-2',
  'lg:col-span-4 lg:row-span-2',
  'lg:col-span-12 lg:row-span-2',
]
const mobile = ['col-span-2 row-span-2', '', '', 'col-span-2', '', '', 'row-span-2', '', '', 'col-span-2']

export default function Gallery() {
  const [open, setOpen] = useState(null)

  const step = useCallback((d) => setOpen((v) => (v + d + gallery.length) % gallery.length), [])

  useEffect(() => {
    if (open == null) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, step])

  return (
    <section id="gallery" className="bg-bone text-charcoal py-24 lg:py-36">
      <div className="container-x">
        <SectionHeading
          tone="light"
          index="06"
          label="Project Gallery"
          title="Work that keeps America moving."
          intro="Aggregate deliveries, road work, site hauling and the trucks that make it happen."
          aside={<p className="text-charcoal/50 mt-3 text-xs">Representative photography for demonstration.</p>}
        />

        <ul className="mt-14 grid auto-rows-[150px] grid-cols-2 gap-2 sm:auto-rows-[200px] sm:gap-3 lg:mt-20 lg:grid-flow-dense lg:auto-rows-[120px] lg:grid-cols-12 xl:auto-rows-[136px]">
          {gallery.map((g, i) => (
            <Reveal as="li" key={g.src} delay={(i % 3) * 0.06} className={`${mobile[i]} ${layout[i]} relative`}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group bg-charcoal relative block h-full w-full overflow-hidden text-left"
                aria-label={`View photo: ${g.caption}`}
              >
                <Picture
                  src={g.src}
                  alt={g.alt}
                  sizes={i === 9 ? '100vw' : '(min-width: 1024px) 40vw, 50vw'}
                  className="h-full w-full object-cover transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(.2,.7,.1,1)] group-hover:scale-[1.06] group-hover:brightness-[.7]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 sm:p-5">
                  <span>
                    <span className="font-label text-amber block text-[0.6rem] font-bold tracking-[0.22em] uppercase sm:text-[0.65rem]">
                      {g.tag}
                    </span>
                    <span className="font-display text-bone mt-1 block text-base leading-tight font-bold uppercase sm:text-xl">
                      {g.caption}
                    </span>
                  </span>
                  <span className="bg-amber text-charcoal hidden h-9 w-9 translate-y-2 items-center justify-center opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:flex">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open != null && (
          <motion.div
            className="fixed inset-0 z-[80] flex flex-col bg-[#0b0c0d]/96 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="container-x flex h-20 shrink-0 items-center justify-between">
              <span className="font-label text-steel text-xs font-bold tracking-[0.22em]">
                {String(open + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="text-bone hover:bg-amber hover:text-charcoal flex h-12 w-12 items-center justify-center border border-white/20 transition-colors"
                aria-label="Close viewer"
                autoFocus
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
              <AnimatePresence mode="wait">
                <motion.img
                  key={open}
                  src={asset(`${gallery[open].src}.webp`)}
                  alt={gallery[open].alt}
                  className="max-h-full max-w-full object-contain"
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                />
              </AnimatePresence>
              <button
                type="button"
                onClick={() => step(-1)}
                className="bg-charcoal/80 text-bone hover:bg-amber hover:text-charcoal absolute left-3 flex h-12 w-12 items-center justify-center border border-white/15 transition-colors sm:left-6"
                aria-label="Previous photo"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="bg-charcoal/80 text-bone hover:bg-amber hover:text-charcoal absolute right-3 flex h-12 w-12 items-center justify-center border border-white/15 transition-colors sm:right-6"
                aria-label="Next photo"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
            <div className="container-x flex shrink-0 items-center gap-4 py-6">
              <span className="font-label text-amber text-[0.68rem] font-bold tracking-[0.22em] uppercase">{gallery[open].tag}</span>
              <span className="font-display text-bone text-2xl font-bold uppercase">{gallery[open].caption}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
