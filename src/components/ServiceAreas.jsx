import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { MapPin, Phone, Navigation } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { serviceAreas, business } from '../data/businessData'

const ServiceMap = lazy(() => import('./ServiceMap'))

function MapFallback() {
  return (
    <div className="bg-coal grid-texture flex h-full w-full items-center justify-center">
      <span className="font-label text-steel text-xs tracking-[0.2em] uppercase">Loading map…</span>
    </div>
  )
}

export default function ServiceAreas() {
  const [active, setActive] = useState(null)
  const [mountMap, setMountMap] = useState(false)
  const wrapRef = useRef(null)

  // Only load Leaflet + tiles when the section approaches the viewport.
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setMountMap(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="service-areas" className="bg-charcoal relative py-24 lg:py-36">
      <div className="container-x">
        <SectionHeading
          index="05"
          label="Service Areas"
          title={
            <>
              Proudly serving <br className="hidden md:block" />
              Greater Houston.
            </>
          }
          intro="Based in Houston and running daily routes across the metro. Select a community to see it on the map."
        />

        <div ref={wrapRef} className="mt-14 grid border border-white/10 lg:mt-20 lg:grid-cols-12">
          {/* Area list */}
          <div className="flex flex-col lg:col-span-4">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
              <span className="font-label text-steel text-[0.7rem] font-bold tracking-[0.2em] uppercase">
                {serviceAreas.length} communities
              </span>
              <span className="demo-tag">Sample areas</span>
            </div>
            <ul className="grid grid-cols-2 lg:grid-cols-1">
              {serviceAreas.map((a, i) => {
                const on = active === i
                return (
                  <li key={a.name} className="border-b border-white/10 odd:border-r lg:odd:border-r-0">
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-pressed={on}
                      className={`group flex w-full items-center gap-4 px-5 py-4 text-left transition-colors sm:px-6 ${
                        on ? 'bg-slate' : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <span
                        className={`flex h-2.5 w-2.5 shrink-0 transition-colors ${on || a.primary ? 'bg-amber' : 'bg-bone/40 group-hover:bg-bone'}`}
                      />
                      <span className="flex-1">
                        <span className="font-display text-bone block text-[1.45rem] leading-none font-bold uppercase">
                          {a.name}
                        </span>
                        <span className="text-steel mt-1 hidden text-xs sm:block">{a.note}</span>
                      </span>
                      <Navigation
                        className={`hidden h-4 w-4 transition-all lg:block ${on ? 'text-amber' : 'text-steel/0 group-hover:text-steel'}`}
                      />
                    </button>
                  </li>
                )
              })}
            </ul>
            <div className="mt-auto space-y-4 p-6">
              <p className="text-steel text-sm leading-relaxed">
                <MapPin className="text-amber mr-1.5 inline h-4 w-4 align-[-3px]" />
                Outside these communities? Many surrounding areas can be scheduled — call dispatch to confirm.
              </p>
              <a href={business.phone.href} className="btn btn-outline w-full">
                <Phone className="h-4 w-4" /> Check my area
              </a>
            </div>
          </div>

          {/* Map */}
          <Reveal className="relative h-[420px] border-t border-white/10 sm:h-[520px] lg:col-span-8 lg:h-auto lg:min-h-[640px] lg:border-t-0 lg:border-l">
            {mountMap ? (
              <Suspense fallback={<MapFallback />}>
                <ServiceMap areas={serviceAreas} activeIndex={active} onSelect={setActive} />
              </Suspense>
            ) : (
              <MapFallback />
            )}
            <div className="bg-charcoal/85 font-label text-bone/80 pointer-events-none absolute top-4 left-4 z-[500] flex items-center gap-2 border border-white/10 px-3 py-2 text-[0.65rem] font-semibold tracking-[0.18em] uppercase backdrop-blur">
              <span className="border-amber h-2.5 w-5 border border-dashed" />
              Approx. sample coverage
            </div>
          </Reveal>
        </div>
        <p className="text-steel/70 mt-4 text-xs">
          Service areas shown are demonstration content and require confirmation by the business. Map data © OpenStreetMap
          contributors.
        </p>
      </div>
    </section>
  )
}
