// Sends a form submission to the ReviewSend lead service, which emails it to
// the business through Resend (no activation email needed by the owner).
//
// DEMO MODE: LEADS_LIVE is false until Milly approves the site and his email is
// added to the `milly-miles-trucking` client in reviewsend-leads/clients.js.
// While false, nothing is sent and the form tells visitors to call or text.
export const LEADS_LIVE = false
export const SITE_KEY = 'milly-miles-trucking'
const ENDPOINT = 'https://reviewsend-leads.vercel.app/api/lead'
const loadedAt = Date.now()

export async function sendLead(fields, { subject, source } = {}) {
  if (!LEADS_LIVE) {
    await new Promise(r => setTimeout(r, 500))
    return { ok: true, demo: true }
  }
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...fields,
      site: SITE_KEY,
      subject,
      source,
      page: typeof window !== 'undefined' ? window.location.href : '',
      _t: loadedAt,
    }),
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok || !json.ok) throw new Error(json.error || 'Send failed')
  return json
}
