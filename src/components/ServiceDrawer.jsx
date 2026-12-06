import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Check, ArrowUpRight, Phone, Info } from 'lucide-react'
import Picture from './ui/Picture'
import { business } from '../data/businessData'
import { requestQuoteFor } from '../lib/quoteService'

export default function ServiceDrawer({ service, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!service) return
    const prev = document.activeElement
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      prev?.focus?.({ preventScroll: true })
    }
  }, [service, onClose])

  return (
    <AnimatePresence>
      {service && (
        <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button
            type="button"
            aria-label="Close details"
            className="absolute inset-0 h-full w-full cursor-default bg-black/60 backdrop-blur-[2px]"
            onClick={onClose}
            tabIndex={-1}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            className="bg-bone text-charcoal absolute inset-y-0 right-0 flex w-full max-w-[560px] flex-col overflow-y-auto"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.2, 0.7, 0.1, 1] }}
          >
            <div className="relative aspect-[16/10] shrink-0">
              <Picture src={service.image} alt={service.alt} sizes="560px" className="h-full w-full object-cover" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="bg-charcoal text-bone hover:bg-amber hover:text-charcoal absolute top-4 right-4 flex h-12 w-12 items-center justify-center transition-colors"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                <span className="font-label text-amber text-xs font-bold tracking-[0.22em]">SERVICE {service.number}</span>
                <h3 id="drawer-title" className="display text-bone mt-2 text-5xl">
                  {service.title}
                </h3>
              </div>
            </div>

            <div className="flex-1 p-6 sm:p-8">
              <p className="text-charcoal/75 text-[1.02rem] leading-relaxed">{service.description}</p>

              <h4 className="font-label text-charcoal/50 mt-8 text-[0.7rem] font-bold tracking-[0.22em] uppercase">
                Typical loads
              </h4>
              <ul className="border-charcoal/12 mt-3 border-t">
                {service.materials.map((m) => (
                  <li key={m} className="border-charcoal/12 flex items-center gap-3 border-b py-3 text-[0.95rem]">
                    <Check className="text-amber-deep h-4 w-4 shrink-0" strokeWidth={2.5} />
                    {m}
                  </li>
                ))}
              </ul>

              <dl className="mt-8 grid grid-cols-1 gap-px bg-charcoal/12 sm:grid-cols-2">
                <div className="bg-bone-2 p-4">
                  <dt className="font-label text-charcoal/50 text-[0.65rem] font-bold tracking-[0.2em] uppercase">Ideal for</dt>
                  <dd className="mt-1 text-sm font-medium">{service.idealFor}</dd>
                </div>
                <div className="bg-bone-2 p-4">
                  <dt className="font-label text-charcoal/50 text-[0.65rem] font-bold tracking-[0.2em] uppercase">Coverage</dt>
                  <dd className="mt-1 text-sm font-medium">Greater Houston (sample area)</dd>
                </div>
              </dl>

              {service.note && (
                <p className="border-amber bg-amber/10 text-charcoal/80 mt-6 flex gap-3 border-l-2 p-4 text-sm">
                  <Info className="text-amber-deep mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    <strong className="font-semibold">Demo note:</strong> {service.note}
                  </span>
                </p>
              )}
            </div>

            <div className="border-charcoal/12 bg-bone sticky bottom-0 grid grid-cols-1 gap-3 border-t p-6 sm:grid-cols-2 sm:p-8">
              <button
                type="button"
                className="btn btn-dark"
                onClick={() => {
                  onClose()
                  setTimeout(() => requestQuoteFor(service.formMaterial), 320)
                }}
              >
                Quote this service <ArrowUpRight className="h-4 w-4" />
              </button>
              <a href={business.phone.href} className="btn btn-outline-dark">
                <Phone className="h-4 w-4" /> {business.phone.display}
              </a>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
