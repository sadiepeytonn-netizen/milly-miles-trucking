import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { business } from '../data/business.js'

/* ---------- Logo: Milly's own mascot + wordmark ---------- */
export function Logo({ light = false }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <img className="logo__mark" src="/images/mascot.webp" alt="" width="240" height="240" />
      <span className="logo__text">
        <span className="logo__name">Milly Miles</span>
        <span className="logo__sub">Trucking · You call, we haul</span>
      </span>
    </span>
  )
}

export function Stars({ n = 5 }) {
  return <span className="stars" aria-label={`${n} out of 5 stars`}>{'★'.repeat(n)}</span>
}

/* ---------- Reveal-on-scroll. Content is visible without JS (SEO-safe). ---------- */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('in'); io.disconnect() }
    }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>{children}</Tag>
}

export function CallButton({ className = 'btn btn--accent', label }) {
  return (
    <a href={business.phoneHref} className={className}>
      <Icon name="phone" /> {label || business.phone}
    </a>
  )
}

export function BookButton({ className = 'btn btn--outline-light', label = 'Book online' }) {
  return (
    <a href={business.bookingUrl} className={className} target="_blank" rel="noopener">
      <Icon name="calendar" /> {label}
    </a>
  )
}

export function Breadcrumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map(([name, to], i) => (
          <li key={to}>{i < items.length - 1 ? <Link to={to}>{name}</Link> : <span aria-current="page">{name}</span>}</li>
        ))}
      </ol>
    </nav>
  )
}

export function Faq({ items, title = 'Frequently asked questions', id = 'faq-title' }) {
  return (
    <section className="faq" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {items.map(([q, a]) => (
        <details key={q} className="faq__item">
          <summary><h3>{q}</h3><span className="faq__plus" aria-hidden="true" /></summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  )
}

/* ---------- Icon set (inline SVG, no external requests) ---------- */
const paths = {
  phone: 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z',
  sms: 'M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2zm4 6.5h.01M12 10.5h.01M16 10.5h.01',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  chevron: 'M6 9l6 6 6-6',
  close: 'M6 6l12 12M18 6L6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  google: 'M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3zM12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22zM6.4 14a6 6 0 0 1 0-3.9V7.5H3.1a10 10 0 0 0 0 9zM12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.7 9.4 5.9 12 5.9z',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5M8 14h3v3H8z',
  truck: 'M2 7h11v9H2zM13 10h4l3 3v3h-7M6.5 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM16.5 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  sofa: 'M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 17v2M19 17v2',
  fridge: 'M6 3h12v18H6zM6 10h12M9 6v2M9 13v3',
  house: 'M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-5h4v5',
  hammer: 'M14 4l6 6-2 2-6-6zM12 6l-9 9 3 3 9-9M16 4l2-1 3 3-1 2',
  leaf: 'M5 19c0-8 5-14 15-15-1 10-7 15-15 15zM5 19l7-7',
  shed: 'M3 10l9-6 9 6M5 9v11h14V9M9 20v-6h6v6',
  curb: 'M2 18h20M2 14h6v4M14 8h6v6h-6zM16 8V6h2v2M9 11l3 3',
  boxes: 'M3 12h8v8H3zM13 12h8v8h-8zM8 4h8v8H8zM6 12v2M16 12v2M11 4v2',
  route: 'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 17h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7',
  dumpster: 'M3 9h18l-2 10H5zM2 9l2-4h16l2 4M7 13v3M12 13v3M17 13v3',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
  cash: 'M2 7h20v10H2zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM5 10v4M19 10v4',
  broom: 'M14 3l-3 9M8 12h8l2 9H6zM10 16v5M14 16v5',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
  shield: 'M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z',
  camera: 'M4 7h3l2-3h6l2 3h3v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01',
  facebook: 'M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8z',
  alert: 'M12 3l10 18H2zM12 10v5M12 18h.01',
  gift: 'M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9c-2-4-6-4-6-1.5S9 9 12 9zM12 9c2-4 6-4 6-1.5S15 9 12 9z',
}
export function Icon({ name, className = '' }) {
  const filled = ['phone', 'pin', 'google', 'star'].includes(name)
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true"
      fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'}
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}
