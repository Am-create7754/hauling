import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Phone, ArrowUpRight, Clock } from 'lucide-react'
import Logo from './ui/Logo'
import { business, navLinks } from '../data/businessData'

function useActiveSection(ids) {
  const [active, setActive] = useState('#top')
  useEffect(() => {
    const els = ids.map((id) => document.querySelector(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

const sectionIds = navLinks.map((l) => l.href)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar — collapses on scroll */}
      <div
        className={`hidden overflow-hidden border-b border-white/10 bg-black/30 backdrop-blur-sm transition-[max-height,opacity] duration-500 md:block ${
          scrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'
        }`}
      >
        <div className="container-x font-label text-steel flex h-10 items-center justify-between text-[0.7rem] font-medium tracking-[0.14em] uppercase">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <span className="bg-amber h-1.5 w-1.5" />
              Serving {business.region}
            </span>
            <span className="hidden items-center gap-2 lg:flex">
              <Clock className="h-3.5 w-3.5" />
              Dispatch {business.hours[0].days} · {business.hours[0].time}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-steel/70 hidden lg:inline">
              {business.credentials.usdot.label} {business.credentials.usdot.value} · Demo placeholder
            </span>
            <a href={business.phone.href} className="text-bone hover:text-amber flex items-center gap-2 transition-colors">
              <Phone className="h-3.5 w-3.5" />
              {business.phone.display}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled ? 'bg-charcoal/92 border-b border-white/10 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav
          className={`container-x flex items-center justify-between transition-[height] duration-500 ${
            scrolled ? 'h-[68px]' : 'h-[84px]'
          }`}
          aria-label="Primary"
        >
          <a href="#top" aria-label={`${business.name} — back to top`} className="shrink-0">
            <Logo compact={scrolled} />
          </a>

          <ul className="hidden items-center gap-1 xl:flex">
            {navLinks.map((l) => {
              const isActive = active === l.href || (l.href === '#quote' && active === '#quote')
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={`font-label relative px-3.5 py-2 text-[0.8rem] font-semibold tracking-[0.14em] uppercase transition-colors ${
                      isActive ? 'text-bone' : 'text-bone/65 hover:text-bone'
                    }`}
                  >
                    {l.label}
                    <span
                      className={`bg-amber absolute right-3.5 -bottom-0.5 left-3.5 h-[2px] origin-left transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={business.phone.href}
              className="font-label text-bone hover:text-amber hidden items-center gap-3 pr-2 transition-colors lg:flex"
            >
              <span className="flex h-10 w-10 items-center justify-center border border-white/20">
                <Phone className="h-4 w-4" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-steel text-[0.62rem] font-semibold tracking-[0.2em] uppercase">Call dispatch</span>
                <span className="text-[0.95rem] font-semibold tracking-wide">{business.phone.display}</span>
              </span>
            </a>
            <a href="#quote" className={`btn btn-primary hidden sm:inline-flex ${scrolled ? 'min-h-[46px]' : ''}`}>
              Request a Quote
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="text-bone flex h-12 w-12 items-center justify-center border border-white/20 xl:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="bg-charcoal grid-texture fixed inset-0 z-[60] flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="container-x flex h-[76px] items-center justify-between border-b border-white/10">
              <a href="#top" onClick={() => setOpen(false)}>
                <Logo compact />
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-bone flex h-12 w-12 items-center justify-center border border-white/20"
                aria-label="Close menu"
                autoFocus
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="container-x flex-1 overflow-y-auto py-6">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, duration: 0.4 }}
                  className="border-b border-white/10"
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-bone hover:text-amber flex items-center justify-between py-4 text-[2.4rem] leading-none font-bold uppercase transition-colors"
                  >
                    {l.label}
                    <span className="font-label text-steel text-xs tracking-[0.2em]">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="container-x grid grid-cols-2 gap-3 border-t border-white/10 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <a href={business.phone.href} className="btn btn-outline">
                <Phone className="h-4 w-4" /> Call
              </a>
              <a href="#quote" onClick={() => setOpen(false)} className="btn btn-primary">
                Get a Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
