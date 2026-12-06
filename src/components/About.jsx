import { ArrowUpRight } from 'lucide-react'
import Picture from './ui/Picture'
import Reveal from './ui/Reveal'
import { aboutFacts, business } from '../data/businessData'

export default function About() {
  return (
    <section id="about" className="bg-bone text-charcoal relative overflow-hidden py-24 lg:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[4/3] lg:aspect-[4/5]">
            <Picture
              src="/images/about-fleet"
              alt="Three conventional-cab trucks parked side by side on a gravel yard"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full w-full object-cover object-[50%_40%]"
            />
          </div>
          <div className="bg-charcoal text-bone absolute -right-2 -bottom-8 w-[min(78%,340px)] p-6 sm:right-6 sm:p-7">
            <span className="hazard absolute inset-x-0 top-0 h-[3px]" />
            <p className="font-label text-amber text-[0.68rem] font-bold tracking-[0.22em] uppercase">Locally based</p>
            <p className="font-display mt-3 text-[1.7rem] leading-[1.05] font-semibold uppercase">
              Houston roads. Houston job sites. Houston dispatch.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col justify-center lg:col-span-6 lg:pl-4">
          <Reveal>
            <p className="eyebrow text-charcoal/70">
              <span className="text-charcoal">03</span>About Us
            </p>
            <h2 className="display mt-5 text-[2.6rem] sm:text-6xl lg:text-[4.2rem]">
              A hauling company built on showing up.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="text-charcoal/75 mt-8 space-y-5 text-[1.05rem] leading-relaxed">
            <p>
              {business.name} moves the materials that Greater Houston is built on — aggregate, fill, topsoil, millings
              and site debris — for contractors, developers, landscapers and property owners.
            </p>
            <p>
              We run a straightforward operation: the right truck for the load, a dispatcher who answers the phone, and
              drivers who treat your site like a job site, not a drop-off point.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <dl className="border-charcoal/15 mt-10 grid grid-cols-1 border-t sm:grid-cols-2">
              {aboutFacts.map((f, i) => (
                <div
                  key={f.label}
                  className={`border-charcoal/15 border-b py-5 ${i % 2 === 1 ? 'sm:border-l sm:pl-6' : 'sm:pr-6'}`}
                >
                  <dt className="font-label text-charcoal/50 text-[0.68rem] font-bold tracking-[0.2em] uppercase">{f.label}</dt>
                  <dd className="mt-1.5 flex flex-wrap items-center gap-2 text-[1.02rem] font-semibold">
                    {f.value}
                    {f.placeholder && <span className="demo-tag-dark">Placeholder</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#why" className="btn btn-dark">
                Why contractors call us <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="#service-areas" className="btn btn-outline-dark">
                Where we haul
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
