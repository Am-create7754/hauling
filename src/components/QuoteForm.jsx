import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Clock, LoaderCircle, Mail, Phone, AlertCircle, RotateCcw, Info } from 'lucide-react'
import Reveal from './ui/Reveal'
import { business, materials } from '../data/businessData'
import { submitQuote, isDemoMode } from '../lib/quoteService'
import { asset } from '../lib/asset'

const loadSizes = ['Single load', '2 – 5 loads', '6 – 10 loads', '10+ loads / ongoing project', 'Not sure — help me estimate']

const initial = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  material: '',
  pickup: '',
  delivery: '',
  loadSize: '',
  date: '',
  details: '',
}

const todayISO = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

function formatPhone(v) {
  const d = v.replace(/\D/g, '').replace(/^1(?=\d{10})/, '').slice(0, 10)
  if (d.length < 4) return d
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
}

function validate(v) {
  const e = {}
  if (v.fullName.trim().length < 2) e.fullName = 'Please enter your full name.'
  const digits = v.phone.replace(/\D/g, '')
  if (!digits) e.phone = 'A phone number is required so dispatch can reach you.'
  else if (digits.length !== 10) e.phone = 'Enter a 10-digit US phone number.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'That email address doesn’t look right.'
  if (!v.material) e.material = 'Select the material you need hauled.'
  if (v.pickup.trim().length < 3) e.pickup = 'Enter a pickup address, supplier or ZIP code (or “Not sure”).'
  if (v.delivery.trim().length < 3) e.delivery = 'Enter the delivery address or ZIP code.'
  else if (/^\d+$/.test(v.delivery.trim()) && !/^\d{5}$/.test(v.delivery.trim())) e.delivery = 'ZIP codes are 5 digits.'
  if (!v.loadSize) e.loadSize = 'Choose an estimated load size.'
  if (!v.date) e.date = 'Choose a preferred service date.'
  else if (v.date < todayISO()) e.date = 'The service date can’t be in the past.'
  if (v.details.length > 1000) e.details = 'Please keep details under 1,000 characters.'
  return e
}

function Field({ id, label, optional, error, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="font-label text-charcoal/70 mb-2 flex items-center justify-between text-[0.7rem] font-bold tracking-[0.18em] uppercase">
        <span>
          {label} {!optional && <span className="text-amber-deep" aria-hidden="true">*</span>}
        </span>
        {optional && <span className="text-charcoal/40 tracking-[0.12em]">Optional</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            className="mt-2 flex items-start gap-1.5 text-[0.82rem] font-medium text-red-700"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <AlertCircle className="mt-[2px] h-3.5 w-3.5 shrink-0" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function QuoteForm() {
  const uid = useId()
  const formRef = useRef(null)
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [result, setResult] = useState(null)
  const [submitted, setSubmitted] = useState(null)

  // Pre-fill material when a service's "Quote this service" button is used.
  useEffect(() => {
    const onPrefill = (e) => {
      const m = e.detail?.material
      if (m && materials.includes(m)) {
        setValues((v) => ({ ...v, material: m }))
        setStatus((s) => (s === 'success' ? 'idle' : s))
      }
    }
    window.addEventListener('ir:prefill-quote', onPrefill)
    return () => window.removeEventListener('ir:prefill-quote', onPrefill)
  }, [])

  const id = (n) => `${uid}-${n}`

  const update = (name) => (e) => {
    const raw = e.target.value
    const value = name === 'phone' ? formatPhone(raw) : raw
    const next = { ...values, [name]: value }
    setValues(next)
    if (touched[name]) setErrors(validate(next))
  }
  const blur = (name) => () => {
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors(validate(values))
  }
  const err = (name) => (touched[name] ? errors[name] : undefined)
  const aria = (name) => ({
    id: id(name),
    name,
    'aria-invalid': err(name) ? 'true' : 'false',
    'aria-describedby': err(name) ? `${id(name)}-error` : undefined,
    onBlur: blur(name),
    onChange: update(name),
    value: values[name],
  })

  const onSubmit = async (e) => {
    e.preventDefault()
    const v = validate(values)
    setErrors(v)
    setTouched(Object.fromEntries(Object.keys(initial).map((k) => [k, true])))
    const first = Object.keys(initial).find((k) => v[k])
    if (first) {
      const el = formRef.current?.querySelector(`[name="${first}"]`)
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      el?.focus({ preventScroll: true })
      return
    }
    setStatus('loading')
    try {
      const res = await submitQuote(values)
      setResult(res)
      setSubmitted(values)
      setStatus('success')
      setValues(initial)
      setTouched({})
      setErrors({})
    } catch {
      setStatus('error')
    }
  }

  const errorCount = Object.keys(errors).filter((k) => touched[k]).length

  return (
    <section id="quote" className="bg-bone text-charcoal relative py-24 lg:py-36">
      <div className="container-x grid gap-0 lg:grid-cols-12">
        {/* Info column */}
        <Reveal className="bg-charcoal text-bone relative overflow-hidden lg:col-span-5">
          <img
            src={asset('/images/tx-shovel-sm.webp')}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-[0.18]"
          />
          <div className="from-charcoal via-charcoal/90 absolute inset-0 bg-gradient-to-b to-charcoal/70" />
          <div className="relative flex h-full flex-col p-7 sm:p-10 xl:p-14">
            <p className="eyebrow text-steel">
              <span className="text-amber">09</span>Request a Quote
            </p>
            <h2 className="display mt-5 text-[2.6rem] sm:text-[3.6rem] xl:text-[4.2rem]">
              Let&apos;s get your next project moving.
            </h2>
            <p className="text-steel mt-6 max-w-md text-[1.02rem] leading-relaxed">
              Tell us a little about your hauling requirements. Our team will get back to you.
            </p>

            <ul className="mt-10 border-t border-white/10">
              <li className="border-b border-white/10">
                <a href={business.phone.href} className="group flex items-center gap-4 py-5">
                  <span className="bg-amber text-charcoal flex h-11 w-11 items-center justify-center">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="font-label text-steel block text-[0.65rem] font-bold tracking-[0.2em] uppercase">
                      Dispatch line
                    </span>
                    <span className="font-display group-hover:text-amber block text-2xl font-bold tracking-wide transition-colors">
                      {business.phone.display}
                    </span>
                  </span>
                </a>
              </li>
              <li className="border-b border-white/10">
                <a href={business.email.href} className="group flex items-center gap-4 py-5">
                  <span className="text-amber flex h-11 w-11 items-center justify-center border border-white/15">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="font-label text-steel block text-[0.65rem] font-bold tracking-[0.2em] uppercase">Email</span>
                    <span className="group-hover:text-amber block truncate font-medium transition-colors">
                      {business.email.display}
                    </span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-4 py-5">
                <span className="text-amber flex h-11 w-11 shrink-0 items-center justify-center border border-white/15">
                  <Clock className="h-4 w-4" />
                </span>
                <span className="text-sm">
                  <span className="font-label text-steel block text-[0.65rem] font-bold tracking-[0.2em] uppercase">
                    Office hours
                  </span>
                  {business.hours.map((h) => (
                    <span key={h.days} className="mt-1 flex gap-3">
                      <span className="text-steel w-20">{h.days}</span>
                      <span>{h.time}</span>
                    </span>
                  ))}
                </span>
              </li>
            </ul>
            <div className="mt-auto pt-8">
              <span className="demo-tag">Demo contact details</span>
            </div>
          </div>
        </Reveal>

        {/* Form column */}
        <Reveal delay={0.08} className="border-charcoal/10 relative border bg-white lg:col-span-7 lg:border-l-0">
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                className="flex h-full flex-col p-7 sm:p-10 xl:p-14"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                role="status"
                aria-live="polite"
              >
                <span className="bg-amber text-charcoal flex h-16 w-16 items-center justify-center">
                  <Check className="h-8 w-8" strokeWidth={2.5} />
                </span>
                <h3 className="display mt-8 text-5xl sm:text-6xl">Request received.</h3>
                <p className="text-charcoal/70 mt-4 max-w-lg text-[1.02rem] leading-relaxed">
                  Thanks{submitted?.fullName ? `, ${submitted.fullName.split(' ')[0]}` : ''}. In a live deployment, dispatch would
                  review your {submitted?.material?.toLowerCase()} request and contact you at {submitted?.phone}.
                </p>
                {result?.demo && (
                  <p className="border-amber bg-amber/10 text-charcoal/85 mt-6 flex max-w-lg gap-3 border-l-2 p-4 text-sm leading-relaxed">
                    <Info className="text-amber-deep mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      <strong>Demo mode:</strong> this prototype is not connected to an email or backend service, so no request
                      was sent. Reference {result.reference} is for demonstration only.
                    </span>
                  </p>
                )}
                <dl className="bg-charcoal/10 mt-8 grid max-w-lg grid-cols-2 gap-px text-sm">
                  {[
                    ['Material', submitted?.material],
                    ['Load size', submitted?.loadSize],
                    ['Delivery', submitted?.delivery],
                    ['Preferred date', submitted?.date ? new Date(`${submitted.date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : ''],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-bone p-4">
                      <dt className="font-label text-charcoal/50 text-[0.65rem] font-bold tracking-[0.2em] uppercase">{k}</dt>
                      <dd className="mt-1 truncate font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-10 flex flex-wrap gap-3">
                  <button type="button" onClick={() => setStatus('idle')} className="btn btn-dark">
                    <RotateCcw className="h-4 w-4" /> Submit another request
                  </button>
                  <a href={business.phone.href} className="btn btn-outline-dark">
                    <Phone className="h-4 w-4" /> Call dispatch
                  </a>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                ref={formRef}
                noValidate
                onSubmit={onSubmit}
                className="p-7 sm:p-10 xl:p-14"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                aria-describedby={`${uid}-required`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-3xl font-bold uppercase">Project details</h3>
                  <p id={`${uid}-required`} className="text-charcoal/50 text-xs">
                    <span className="text-amber-deep">*</span> Required fields
                  </p>
                </div>

                <fieldset className="mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-2" disabled={status === 'loading'}>
                  <legend className="sr-only">Contact information</legend>
                  <Field id={id('fullName')} label="Full name" error={err('fullName')}>
                    <input type="text" autoComplete="name" className="field-input" placeholder="Jordan Smith" {...aria('fullName')} />
                  </Field>
                  <Field id={id('company')} label="Company name" optional>
                    <input
                      type="text"
                      autoComplete="organization"
                      className="field-input"
                      placeholder="Company or project"
                      {...aria('company')}
                    />
                  </Field>
                  <Field id={id('phone')} label="Phone number" error={err('phone')}>
                    <input
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      className="field-input"
                      placeholder="(713) 555-0100"
                      {...aria('phone')}
                    />
                  </Field>
                  <Field id={id('email')} label="Email address" error={err('email')}>
                    <input
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      className="field-input"
                      placeholder="you@company.com"
                      {...aria('email')}
                    />
                  </Field>
                </fieldset>

                <div className="border-charcoal/10 my-9 border-t" />

                <fieldset className="grid gap-x-5 gap-y-6 sm:grid-cols-2" disabled={status === 'loading'}>
                  <legend className="sr-only">Hauling requirements</legend>
                  <Field id={id('material')} label="Type of material" error={err('material')}>
                    <select className="field-input" {...aria('material')}>
                      <option value="" disabled>
                        Select material
                      </option>
                      {materials.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  </Field>
                  <Field id={id('loadSize')} label="Estimated load size" error={err('loadSize')}>
                    <select className="field-input" {...aria('loadSize')}>
                      <option value="" disabled>
                        Select load size
                      </option>
                      {loadSizes.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  </Field>
                  <Field id={id('pickup')} label="Pickup location / ZIP" error={err('pickup')}>
                    <input
                      type="text"
                      className="field-input"
                      placeholder="Supplier, address, ZIP — or “Not sure”"
                      {...aria('pickup')}
                    />
                  </Field>
                  <Field id={id('delivery')} label="Delivery location / ZIP" error={err('delivery')}>
                    <input type="text" autoComplete="postal-code" className="field-input" placeholder="Job site address or ZIP" {...aria('delivery')} />
                  </Field>
                  <Field id={id('date')} label="Preferred service date" error={err('date')}>
                    <input type="date" min={todayISO()} className="field-input" {...aria('date')} />
                  </Field>
                  <div className="hidden sm:block" />
                  <Field id={id('details')} label="Additional project details" optional error={err('details')} className="sm:col-span-2">
                    <textarea
                      rows={4}
                      maxLength={1200}
                      className="field-input min-h-[120px] resize-y py-3"
                      placeholder="Site access, gate codes, drop location, tonnage, timing constraints…"
                      {...aria('details')}
                    />
                    <span className="text-charcoal/40 mt-1.5 block text-right text-xs tabular-nums">
                      {values.details.length} / 1000
                    </span>
                  </Field>
                </fieldset>

                <div aria-live="assertive" className="mt-2">
                  {errorCount > 0 && (
                    <p className="flex items-center gap-2 text-sm font-medium text-red-700">
                      <AlertCircle className="h-4 w-4" />
                      Please fix {errorCount} {errorCount === 1 ? 'field' : 'fields'} above.
                    </p>
                  )}
                  {status === 'error' && (
                    <p className="flex items-center gap-2 text-sm font-medium text-red-700">
                      <AlertCircle className="h-4 w-4" />
                      Something went wrong sending your request. Please try again or call {business.phone.display}.
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-charcoal/50 max-w-xs text-xs leading-relaxed">
                    {isDemoMode
                      ? 'Prototype form: submissions are simulated and not delivered anywhere.'
                      : 'We use your details only to respond to this request.'}
                  </p>
                  <button type="submit" className="btn btn-dark min-w-[240px] disabled:opacity-80" disabled={status === 'loading'}>
                    {status === 'loading' ? (
                      <>
                        <LoaderCircle className="h-4 w-4 animate-spin" /> Sending request…
                      </>
                    ) : (
                      <>
                        Request My Quote <ArrowUpRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
