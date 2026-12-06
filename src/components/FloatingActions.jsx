import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Phone, ArrowUpRight } from 'lucide-react'
import { business } from '../data/businessData'

/** Back-to-top button (all sizes) + sticky call/quote bar on phones after the hero. */
export default function FloatingActions() {
  const [show, setShow] = useState(false)
  const [nearQuote, setNearQuote] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.85)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const q = document.getElementById('quote')
    const io = q ? new IntersectionObserver(([e]) => setNearQuote(e.isIntersecting), { threshold: 0.15 }) : null
    if (q) io.observe(q)
    return () => {
      window.removeEventListener('scroll', onScroll)
      io?.disconnect()
    }
  }, [])

  return (
    <>
      <AnimatePresence>
        {show && (
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="bg-charcoal text-bone hover:bg-amber hover:text-charcoal fixed right-8 bottom-8 z-40 hidden h-12 w-12 items-center justify-center border border-white/15 transition-colors md:flex"
            aria-label="Back to top"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {show && !nearQuote && (
          <motion.div
            className="bg-charcoal/95 fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_auto] gap-2 border-t border-white/10 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.1, 1] }}
          >
            <a href={business.phone.href} className="btn btn-outline min-h-[50px] px-2 text-[0.74rem] tracking-[0.12em] whitespace-nowrap">
              <Phone className="h-4 w-4" /> Call Dispatch
            </a>
            <a href="#quote" className="btn btn-primary min-h-[50px] gap-2 px-2 text-[0.74rem] tracking-[0.12em] whitespace-nowrap">
              Get Quote <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-bone flex h-[50px] w-[50px] items-center justify-center border border-white/20"
              aria-label="Back to top"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
