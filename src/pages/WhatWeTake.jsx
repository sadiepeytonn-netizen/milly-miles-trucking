import { Link } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import { takeGroups, askFirst } from '../data/content.js'
import { business } from '../data/business.js'
import { photos } from '../data/images.jsx'
import { Icon, Reveal } from '../components/ui.jsx'
import { CtaBand } from '../components/sections.jsx'

export default function WhatWeTake() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['What We Take', '/what-we-take']]} eyebrow="What we take" photo={photos.garageBefore}
        title="What can Milly Miles haul away?"
        lead="Short answer: almost everything in your house, garage and yard. Here is the list, plus the few items to ask about first." />
      <section className="section">
        <div className="container">
          <div className="take-grid">
            {takeGroups.map((g, i) => (
              <Reveal key={g.title} delay={(i % 3) * 60} className="take-card">
                <h2><Icon name={g.icon} /> {g.title}</h2>
                <ul>{g.items.map(t => <li key={t}><Icon name="check" /> {t}</li>)}</ul>
              </Reveal>
            ))}
            <Reveal delay={120} className="take-card take-card--ask">
              <h2><Icon name="alert" /> Ask first</h2>
              <ul>{askFirst.map(t => <li key={t}>{t}</li>)}</ul>
              <p>Hazardous materials and specialty items need a quick check. Text a photo to <a href={business.smsHref}>{business.phone}</a> and we will let you know.</p>
            </Reveal>
          </div>
          <div className="prose narrow mt-lg">
            <h2>Not on the list?</h2>
            <p>If it is not hazardous and it fits in a trailer, we can usually take it. When in doubt, text a photo. See our <Link to="/services">services</Link> for cleanouts, shed and hot tub removal and more.</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
