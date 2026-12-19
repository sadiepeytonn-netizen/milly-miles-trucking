import { useState } from 'react'
import { services } from '../data/services.js'
import { business } from '../data/business.js'
import { Icon } from './ui.jsx'
import { sendLead } from '../lib/sendLead.js'

// How much junk? A visual picker that fills a little trailer. Helps Milly quote faster.
const LOADS = [
  ['single', 'A few items', 0.12],
  ['quarter', '¼ trailer', 0.25],
  ['half', '½ trailer', 0.5],
  ['three', '¾ trailer', 0.75],
  ['full', 'Full load+', 1],
]

export function LoadPicker({ value, onChange }) {
  const fill = (LOADS.find(l => l[0] === value) || LOADS[0])[2]
  return (
    <fieldset className="load">
      <legend>About how much is there?</legend>
      <svg className="load__trailer" viewBox="0 0 220 70" aria-hidden="true">
        <rect x="8" y="10" width="170" height="40" rx="3" className="load__box" />
        <rect x="11" y={13 + 34 * (1 - fill)} width={164} height={34 * fill} className="load__fill" />
        {fill >= 1 && <path d="M20 13 q20 -12 40 -2 q25 -14 45 -3 q25 -10 50 2 l10 3z" className="load__fill" />}
        <path d="M178 40h22l10 8" className="load__hitch" />
        <circle cx="70" cy="56" r="9" className="load__wheel" /><circle cx="96" cy="56" r="9" className="load__wheel" />
      </svg>
      <div className="load__opts">
        {LOADS.map(([k, label]) => (
          <label key={k} className={value === k ? 'is-on' : ''}>
            <input type="radio" name="load" value={label} checked={value === k} onChange={() => onChange(k)} />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function ContactForm({ compact = false, source = 'Contact page', defaultService = '' }) {
  const [status, setStatus] = useState('idle')
  const [load, setLoad] = useState('half')
  const [demo, setDemo] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    if (data._honey) return
    delete data._honey
    setStatus('sending')
    try {
      const r = await sendLead(data, { subject: compact ? 'Callback request' : 'New junk removal request', source })
      setDemo(!!r.demo)
      setStatus('sent'); form.reset()
      try { sessionStorage.setItem('mmt_lead', '1') } catch {}
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-success" role="status">
        <span className="form-success__icon"><Icon name="check" /></span>
        {demo ? (
          <>
            <h3>Almost there</h3>
            <p>This form is in preview mode and did not send. To book now, call or text <a href={business.phoneHref}>{business.phone}</a> or <a href={business.bookingUrl} target="_blank" rel="noopener">book online</a>.</p>
          </>
        ) : (
          <>
            <h3>Got it. We will be in touch soon.</h3>
            <p>Need it gone faster? Call or text <a href={business.phoneHref}>{business.phone}</a>.</p>
          </>
        )}
      </div>
    )
  }

  return (
    <form className={`form ${compact ? 'form--compact' : ''}`} onSubmit={onSubmit}>
      <input type="text" name="_honey" tabIndex="-1" autoComplete="off" className="hp" aria-hidden="true" />
      <div className="form__row">
        <label>Name<input name="name" required autoComplete="name" placeholder="Your name" /></label>
        <label>Phone<input name="phone" type="tel" required autoComplete="tel" placeholder="(703) 555-0123" /></label>
      </div>
      {!compact && (
        <>
          <div className="form__row">
            <label><span>Email <em>(optional)</em></span><input name="email" type="email" autoComplete="email" placeholder="you@email.com" /></label>
            <label>Pickup address or town<input name="location" autoComplete="street-address" placeholder="e.g. Stafford, VA" /></label>
          </div>
          <label>What do you need?
            <select name="service" defaultValue={defaultService}>
              <option value="">Choose one…</option>
              {services.map(s => <option key={s.slug} value={s.name}>{s.name}</option>)}
              <option value="Something else">Something else</option>
            </select>
          </label>
          <LoadPicker value={load} onChange={setLoad} />
          <label>What needs to go?<textarea name="message" rows="3" placeholder="e.g. old couch, mattress, 10 bags from the garage. Basement or upstairs?" /></label>
        </>
      )}
      <button className="btn btn--accent btn--block" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : compact ? 'Call me back' : 'Get my free quote'}
      </button>
      {status === 'error' && <p className="form__error" role="alert">Something went wrong. Please call or text {business.phone} instead.</p>}
      <p className="form__note">Faster: text photos to <a href={business.smsHref}>{business.phone}</a></p>
    </form>
  )
}
