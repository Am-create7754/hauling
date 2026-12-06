/**
 * Quote submission service.
 * -----------------------------------------------------------------------------
 * PROTOTYPE: by default this simulates a submission and DOES NOT deliver the
 * request anywhere. To connect a real backend, set VITE_QUOTE_ENDPOINT in a
 * `.env` file (e.g. a Formspree/Basin endpoint, a serverless function, or your
 * CRM's webhook). The payload is POSTed as JSON.
 */
const ENDPOINT = import.meta.env.VITE_QUOTE_ENDPOINT

export const isDemoMode = !ENDPOINT

export async function submitQuote(payload) {
  if (!ENDPOINT) {
    await new Promise((r) => setTimeout(r, 1400))
    return { ok: true, demo: true, reference: `DEMO-${Date.now().toString(36).toUpperCase().slice(-6)}` }
  }
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...payload, submittedAt: new Date().toISOString(), source: 'website-quote-form' }),
  })
  if (!res.ok) throw new Error(`Submission failed (${res.status})`)
  return { ok: true, demo: false }
}

/** Lets any component pre-select a material in the quote form and scroll to it. */
export function requestQuoteFor(material) {
  window.dispatchEvent(new CustomEvent('ir:prefill-quote', { detail: { material } }))
  document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })
}
