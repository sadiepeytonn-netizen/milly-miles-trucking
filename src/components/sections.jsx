import { Link } from 'react-router-dom'
import { services } from '../data/services.js'
import { reviews } from '../data/reviews.js'
import { business, areas } from '../data/business.js'
import { Icon, Reveal, Stars, CallButton, BookButton } from './ui.jsx'

export function ServiceGrid({ items = services, headingLevel = 'h3' }) {
  const H = headingLevel
  return (
    <div className="svc-grid">
      {items.map((s, i) => (
        <Reveal key={s.slug} delay={(i % 3) * 60}>
          <Link to={`/services/${s.slug}`} className="svc-card">
            <span className="svc-card__num" aria-hidden="true">{String(services.indexOf(s) + 1).padStart(2, '0')}</span>
            <span className="svc-card__icon"><Icon name={s.icon} /></span>
            <H>{s.name}</H>
            <p>{s.short}</p>
            <span className="svc-card__more">Details <Icon name="arrow" /></span>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}

const fmtDate = d => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

export function ReviewCard({ r, big = false }) {
  return (
    <figure className={`review ${big ? 'review--big' : ''}`}>
      <div className="review__top"><Stars n={r.rating} />{r.source === 'Google' && <Icon name="google" className="review__g" />}</div>
      <blockquote>{r.text}</blockquote>
      <figcaption>
        <span className="review__avatar" aria-hidden="true">{r.name[0]}</span>
        <span><strong>{r.name}</strong><small>{r.role ? `${r.role} · ` : ''}{r.source} review{r.date ? ` · ${fmtDate(r.date)}` : ''}{r.excerpt ? ' · excerpt' : ''}</small></span>
      </figcaption>
    </figure>
  )
}

export function ReviewsSection({ limit = 6, title = 'Neighbors keep saying the same thing' }) {
  const picks = reviews.filter(r => r.featured).slice(0, limit)
  return (
    <section className="section section--dark" aria-labelledby="reviews-title">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow eyebrow--light">Reviews</p>
          <h2 id="reviews-title" className="section__title">{title}</h2>
          <a className="rating-pill" href={business.googleReviewsUrl} target="_blank" rel="noopener">
            <Icon name="google" /> <Stars /> <strong>5.0</strong> from {business.googleReviewCount} Google reviews, every one five stars
          </a>
        </div>
        <div className="reviews-grid">
          {picks.map((r, i) => <Reveal key={r.name} delay={(i % 3) * 80}><ReviewCard r={r} /></Reveal>)}
        </div>
        <div className="center-row">
          <Link to="/reviews" className="btn btn--accent">More reviews</Link>
          <a href={business.googleReviewsUrl} target="_blank" rel="noopener" className="btn btn--outline-light">Read all {business.googleReviewCount} on Google</a>
        </div>
      </div>
    </section>
  )
}

export function CtaBand({ title = 'Point at it. We haul it.', text = `Text a few photos to ${business.phone} for a quick price, or book a pickup online.` }) {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <img className="cta-band__mark" src="/images/mascot.webp" alt="" width="120" height="120" loading="lazy" />
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-band__btns">
          <CallButton className="btn btn--dark btn--lg" />
          <BookButton className="btn btn--outline-dark btn--lg" />
        </div>
      </div>
    </section>
  )
}

export function TrustRow() {
  const items = [
    ['star', '5.0 on Google', `${business.googleReviewCount} reviews, all five stars`],
    ['bolt', 'Same-day service', 'Stafford & Woodbridge'],
    ['truck', 'We do the lifting', 'Attic, basement, yard or curb'],
    ['shield', `Local since ${business.since}`, 'Owner-run Virginia crew'],
  ]
  return (
    <div className="trust">
      {items.map(([icon, t, s]) => (
        <div key={t} className="trust__item">
          <Icon name={icon} />
          <span><strong>{t}</strong><small>{s}</small></span>
        </div>
      ))}
    </div>
  )
}

export function AreaChips() {
  return (
    <div className="area-chips">
      {areas.map(a => (
        <Link key={a.slug} to={`/service-areas/${a.slug}`} className="area-chip">
          <Icon name="pin" />
          <span><strong>{a.name}</strong><small>{a.towns.slice(0, 3).join(' · ')}</small></span>
          <Icon name="arrow" />
        </Link>
      ))}
    </div>
  )
}
