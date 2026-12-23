import { Link } from 'react-router-dom'
import { services } from '../data/services.js'
import { business, areas } from '../data/business.js'
import { Logo, Icon, Stars } from './ui.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__stripe" aria-hidden="true" />
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>Junk removal, cleanouts and hauling for Stafford, Fredericksburg, Woodbridge and Northern Virginia since {business.since}. {business.slogan}</p>
          <a className="footer__rating" href={business.googleReviewsUrl} target="_blank" rel="noopener">
            <Icon name="google" /> <Stars /> <strong>5.0</strong> · {business.googleReviewCount} Google reviews
          </a>
          <div className="footer__social">
            <a href={business.instagramUrl} target="_blank" rel="noopener" aria-label="Instagram"><Icon name="instagram" /></a>
            <a href={business.facebookUrl} target="_blank" rel="noopener" aria-label="Facebook"><Icon name="facebook" /></a>
            <a href={business.googleCidUrl} target="_blank" rel="noopener" aria-label="Google Business Profile"><Icon name="google" /></a>
          </div>
        </div>
        <div>
          <h3>Services</h3>
          <ul>{services.map(s => <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
        </div>
        <div>
          <h3>Company</h3>
          <ul>
            <li><Link to="/about">About Milly Miles</Link></li>
            <li><Link to="/what-we-take">What We Take</Link></li>
            <li><Link to="/our-work">Our Work</Link></li>
            <li><Link to="/reviews">Reviews</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><a href={business.clientHubUrl} target="_blank" rel="noopener">Client login</a></li>
          </ul>
          <h3 className="mt">Service areas</h3>
          <ul>{areas.map(ar => <li key={ar.slug}><Link to={`/service-areas/${ar.slug}`}>{ar.name}</Link></li>)}</ul>
        </div>
        <div>
          <h3>Contact</h3>
          <address>
            <a href={business.phoneHref}><Icon name="phone" /> {business.phone}</a>
            <a href={business.smsHref}><Icon name="sms" /> Text photos for a quote</a>
            <a href={business.bookingUrl} target="_blank" rel="noopener"><Icon name="calendar" /> Book online</a>
            <a href={`mailto:${business.email}`}><Icon name="mail" /> {business.email}</a>
            <span><Icon name="clock" /> Mon–Fri 8 AM–5 PM<br />Sat &amp; Sun 8 AM–2 PM</span>
            <span><Icon name="pin" /> Based in Stafford, VA</span>
          </address>
          <h3 className="mt">We accept</h3>
          <p className="footer__pay">{business.payments.join(' · ')}</p>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {business.legalName}. All rights reserved.</span>
        <span>All project photos are real Milly Miles Trucking jobs.</span>
      </div>
    </footer>
  )
}
