import { Link } from 'react-router-dom'
import { business } from '../data/business.js'
import { generalFaqs, takeGroups, askFirst } from '../data/content.js'
import { photos, Photo, beforeAfter } from '../data/images.jsx'
import ContactForm from '../components/ContactForm.jsx'
import TrailerScroll from '../components/TrailerScroll.jsx'
import BeforeAfter from '../components/BeforeAfter.jsx'
import { ServiceGrid, ReviewsSection, TrustRow, AreaChips } from '../components/sections.jsx'
import { Icon, Reveal, CallButton, Faq } from '../components/ui.jsx'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <img src={photos.truckTrailer.id} alt="" width={photos.truckTrailer.w} height={photos.truckTrailer.h} fetchpriority="high" />
        </div>
        <div className="container hero__inner">
          <div className="hero__copy">
            <h1><span>You call.</span> <em>We haul.</em></h1>
            <p className="hero__lead">Junk removal, cleanouts and hauling for Stafford, Fredericksburg, Woodbridge and Northern Virginia. Point at it, and our crew carries it out, loads it up and drives it away.</p>
            <div className="hero__btns">
              <CallButton className="btn btn--accent btn--lg" label={`Call ${business.phone}`} />
              <a href={business.smsHref} className="btn btn--outline-light btn--lg"><Icon name="sms" /> Text photos for a price</a>
            </div>
          </div>
        </div>
        <div className="hero__plate" aria-hidden="true">
          <span>EST. {business.since}</span><span>STAFFORD, VA</span>
        </div>
      </section>

      <div className="trust-wrap"><div className="container"><TrustRow /></div></div>

      <TrailerScroll />

      <section className="section section--paper" aria-labelledby="svc-title">
        <div className="container">
          <div className="section__head section__head--split">
            <div>
              <p className="eyebrow">Services</p>
              <h2 id="svc-title" className="section__title">If it fits in a trailer, it can go</h2>
            </div>
            <p className="section__lead">One couch or a whole house. Inside, outside or already at the curb. Here is everything we haul.</p>
          </div>
          <ServiceGrid />
        </div>
      </section>

      <section className="section proof" aria-labelledby="proof-title">
        <div className="container proof__inner">
          <Reveal className="proof__copy">
            <p className="eyebrow">Real job, real photos</p>
            <h2 id="proof-title" className="section__title">Same attic, before and after</h2>
            <p className="lead">Boxes, bins, holiday decorations and years of storage, carried down and hauled off. Drag the handle to see the difference.</p>
            <p>Every photo on this site is from an actual Milly Miles job. No stock photos.</p>
            <Link to="/our-work" className="btn btn--dark">See more of our work</Link>
          </Reveal>
          <Reveal delay={100}><BeforeAfter {...beforeAfter} /></Reveal>
        </div>
      </section>

      <ReviewsSection />

      <section className="section" aria-labelledby="take-title">
        <div className="container take-teaser">
          <div>
            <p className="eyebrow">What we take</p>
            <h2 id="take-title" className="section__title">Almost everything.</h2>
            <p className="section__lead">Furniture, appliances, household junk, yard waste and construction debris. A few things need a quick check first.</p>
            <div className="ask-first">
              <strong><Icon name="alert" /> Ask first</strong>
              <span>{askFirst.join(' · ')}</span>
            </div>
            <Link to="/what-we-take" className="btn btn--ghost">Full list of what we take</Link>
          </div>
          <div className="take-chips">
            {takeGroups.map(g => (
              <div key={g.title} className="take-chips__group">
                <h3><Icon name={g.icon} /> {g.title}</h3>
                <p>{g.items.slice(0, 5).join(', ')}…</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section split section--paper" aria-labelledby="intro-title">
        <div className="container split__inner">
          <Reveal className="split__media">
            <Photo p={photos.curbside} sizes="(max-width: 900px) 100vw, 45vw" />
          </Reveal>
          <Reveal className="split__copy" delay={100}>
            <p className="eyebrow">Local, owner-run</p>
            <h2 id="intro-title" className="section__title">Milly and his crew show up, do the heavy work and leave it clean.</h2>
            <p>Milly Miles Trucking has been hauling junk around Stafford and Northern Virginia since {business.since}. It is a local, Black-owned business run by owner Jamil, better known as Milly, with a crew customers keep describing the same way: on time, polite, respectful and quick.</p>
            <p>We are upfront about price, we communicate, and we treat your home like it matters. That is how you end up with {business.googleReviewCount} five-star reviews and not one under that.</p>
            <Link to="/about" className="btn btn--dark">About Milly Miles</Link>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="areas-title">
        <div className="container areas-teaser">
          <div>
            <p className="eyebrow">Where we haul</p>
            <h2 id="areas-title" className="section__title">Stafford to Northern Virginia</h2>
            <p className="section__lead">Based in Stafford, with same-day service in Stafford and Woodbridge and regular runs from Fredericksburg up through Fairfax, Alexandria, Arlington and Loudoun.</p>
            <Link to="/service-areas" className="btn btn--ghost">All service areas</Link>
          </div>
          <AreaChips />
        </div>
      </section>

      <section className="section section--paper">
        <div className="container narrow"><Faq items={generalFaqs.slice(0, 6)} title="Common questions" /></div>
      </section>

      <section className="section contact-split" aria-labelledby="home-contact">
        <div className="container contact-split__inner">
          <div>
            <p className="eyebrow">Get a price</p>
            <h2 id="home-contact" className="section__title">Tell us what needs to go</h2>
            <p className="section__lead">The fastest way is a text with a couple of photos. Or send the form and we will get back to you with a quote.</p>
            <ul className="contact-lines">
              <li><a href={business.phoneHref}><Icon name="phone" /> {business.phone}</a></li>
              <li><a href={business.smsHref}><Icon name="sms" /> Text photos</a></li>
              <li><a href={business.bookingUrl} target="_blank" rel="noopener"><Icon name="calendar" /> Book online</a></li>
              <li><Icon name="clock" /> {business.hoursText}</li>
            </ul>
          </div>
          <div className="card"><ContactForm source="Home page" /></div>
        </div>
      </section>
    </>
  )
}
