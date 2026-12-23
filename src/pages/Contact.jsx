import PageHero from './PageHero.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { business } from '../data/business.js'
import { Icon } from '../components/ui.jsx'

export default function Contact() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Contact', '/contact']]} eyebrow="Get in touch" title="Get a junk removal quote"
        lead="Text photos for the fastest price, book a pickup online, or send the form below." />
      <section className="section">
        <div className="container contact-split__inner">
          <div className="card"><ContactForm source="Contact page" /></div>
          <div className="contact-info">
            <a href={business.phoneHref} className="contact-tile"><Icon name="phone" /><span><strong>Call</strong>{business.phone}</span></a>
            <a href={business.smsHref} className="contact-tile"><Icon name="sms" /><span><strong>Text photos</strong>{business.phone}</span></a>
            <a href={business.bookingUrl} target="_blank" rel="noopener" className="contact-tile contact-tile--accent"><Icon name="calendar" /><span><strong>Book online</strong>Pick a time that works</span></a>
            <div className="contact-tile"><Icon name="clock" /><span><strong>Hours</strong>{business.hours.map(h => <span key={h.label} className="block">{h.label}: {h.text}</span>)}</span></div>
            <div className="contact-tile"><Icon name="cash" /><span><strong>Payment</strong>{business.payments.join(', ')}</span></div>
            <a href={`mailto:${business.email}`} className="contact-tile"><Icon name="mail" /><span><strong>Email</strong>{business.email}</span></a>
            <a href={business.instagramUrl} target="_blank" rel="noopener" className="contact-tile"><Icon name="instagram" /><span><strong>Instagram</strong>@millymiles_trucking</span></a>
            <div className="map">
              <iframe title="Milly Miles Trucking on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Milly%20Miles%20Trucking%2C%20Stafford%2C%20VA&z=9&output=embed" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
