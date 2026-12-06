import { ArrowUpRight, Phone, Mail, MapPin, Clock } from 'lucide-react'
import Logo from './ui/Logo'
import { SocialGlyph } from './ui/SocialIcons'
import { business, navLinks, services, serviceAreas } from '../data/businessData'

function ColTitle({ children }) {
  return <h3 className="font-label text-steel mb-5 text-[0.68rem] font-bold tracking-[0.22em] uppercase">{children}</h3>
}

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-coal relative overflow-hidden" aria-label="Site footer">
      {/* Closing CTA */}
      <div className="border-b border-white/10">
        <div className="container-x grid gap-10 py-16 lg:grid-cols-12 lg:items-end lg:py-24">
          <div className="lg:col-span-8">
            <p className="eyebrow text-steel">Ready when you are</p>
            <p className="display text-bone mt-5 text-[2.8rem] sm:text-7xl lg:text-[5.6rem]">
              Material to move?
              <br />
              <span className="text-amber">Call dispatch.</span>
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4">
            <a href={business.phone.href} className="btn btn-primary justify-between">
              <span className="flex items-center gap-3">
                <Phone className="h-4 w-4" /> {business.phone.display}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#quote" className="btn btn-outline justify-between">
              Request a quote online <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo />
          <p className="font-display text-bone mt-6 text-2xl font-semibold uppercase">{business.tagline}</p>
          <p className="text-steel mt-3 max-w-sm text-sm leading-relaxed">
            Dump truck services, aggregate delivery and construction hauling for contractors, developers, landscapers and
            homeowners across {business.region}.
          </p>
          <ul className="mt-7 flex gap-2" aria-label="Social media">
            {business.social.map((s) => (
              <li key={s.name}>
                {s.url ? (
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="text-bone hover:bg-amber hover:text-charcoal flex h-11 w-11 items-center justify-center border border-white/15 transition-colors"
                  >
                    <SocialGlyph name={s.name} />
                  </a>
                ) : (
                  <span
                    className="text-steel/50 flex h-11 w-11 cursor-not-allowed items-center justify-center border border-dashed border-white/15"
                    title={`${s.name} profile not set — add the URL in businessData.js`}
                    aria-label={`${s.name} (profile link not yet added)`}
                    role="img"
                  >
                    <SocialGlyph name={s.name} />
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="text-steel/60 mt-3 text-xs">Social profiles: placeholders — add links in businessData.js.</p>
        </div>

        <nav className="lg:col-span-2" aria-label="Footer quick links">
          <ColTitle>Quick links</ColTitle>
          <ul className="space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-bone/80 hover:text-amber transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <ColTitle>Services</ColTitle>
          <ul className="space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <a href="#services" className="text-bone/80 hover:text-amber transition-colors">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <ColTitle>
              Service areas <span className="text-amber/80">· sample</span>
            </ColTitle>
            <p className="text-bone/80 text-sm leading-relaxed">{serviceAreas.map((a) => a.name).join(' · ')}</p>
          </div>
        </div>

        <div className="lg:col-span-3">
          <ColTitle>Contact</ColTitle>
          <ul className="space-y-4 text-sm">
            <li>
              <a href={business.phone.href} className="text-bone hover:text-amber flex gap-3 transition-colors">
                <Phone className="text-amber mt-0.5 h-4 w-4 shrink-0" />
                {business.phone.display}
              </a>
            </li>
            <li>
              <a href={business.email.href} className="text-bone hover:text-amber flex gap-3 break-all transition-colors">
                <Mail className="text-amber mt-0.5 h-4 w-4 shrink-0" />
                {business.email.display}
              </a>
            </li>
            <li className="text-bone/80 flex gap-3">
              <MapPin className="text-amber mt-0.5 h-4 w-4 shrink-0" />
              <span>
                {business.address.line1}
                <br />
                {business.address.line2}
              </span>
            </li>
            <li className="text-bone/80 flex gap-3">
              <Clock className="text-amber mt-0.5 h-4 w-4 shrink-0" />
              <span>
                {business.hours.map((h) => (
                  <span key={h.days} className="block">
                    {h.days}: {h.time}
                  </span>
                ))}
              </span>
            </li>
          </ul>
          <span className="demo-tag mt-5">Placeholder contact details</span>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div className="container-x pointer-events-none select-none" aria-hidden="true">
        <p
          className="font-display -mb-[0.2em] text-center text-[22vw] leading-[0.8] font-extrabold tracking-tight text-transparent lg:text-[17.5vw]"
          style={{ WebkitTextStroke: '1px rgba(245,244,240,0.09)' }}
        >
          IRONRIDGE
        </p>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x text-steel flex flex-col gap-3 py-6 pb-24 text-xs sm:flex-row sm:items-center sm:justify-between md:pb-6">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
          <p className="text-steel/70">
            Demonstration website · all business details, credentials and testimonials are sample content. Photography &amp;
            video via Pexels.
          </p>
        </div>
      </div>
    </footer>
  )
}
