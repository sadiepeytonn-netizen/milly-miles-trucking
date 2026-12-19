import { useEffect, useState } from 'react'
import { business } from '../data/business.js'
import { Icon } from './ui.jsx'

// Milly's holiday giveaway (from his Instagram post). Disappears on its own
// after the entry deadline, so it never goes stale. Delete this file next year
// or change END for a new promo.
const END = new Date('2026-12-25T00:00:00-05:00').getTime()
const BUILT = Date.now()

export default function Giveaway() {
  const [show, setShow] = useState(BUILT < END)
  useEffect(() => {
    let dismissed = false
    try { dismissed = sessionStorage.getItem('mmt_promo') === '1' } catch {}
    if (Date.now() >= END || dismissed) setShow(false)
  }, [])
  if (!show) return null
  return (
    <div className="promo">
      <div className="container promo__inner">
        <Icon name="gift" />
        <p><strong>Win a $1,400 cleanout.</strong> Free to enter: DM “FRESH START” with your name and city on Instagram by Dec 24. Winner announced Christmas Day.</p>
        <a href={business.instagramUrl} target="_blank" rel="noopener" className="promo__link">Enter on Instagram</a>
        <button className="promo__x" aria-label="Hide giveaway" onClick={() => { setShow(false); try { sessionStorage.setItem('mmt_promo', '1') } catch {} }}><Icon name="close" /></button>
      </div>
    </div>
  )
}
