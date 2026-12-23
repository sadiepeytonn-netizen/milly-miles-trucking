import { Link } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import { business } from '../data/business.js'
import { reviews } from '../data/reviews.js'
import { photos, Photo } from '../data/images.jsx'
import { Icon, Reveal } from '../components/ui.jsx'
import { ReviewCard, CtaBand } from '../components/sections.jsx'

const values = [
  ['bolt', 'Fast', 'Quick replies and same-day pickups when the schedule allows. One customer asked for a quote in the evening and had the job done the next morning.'],
  ['cash', 'Upfront', 'You get the price before we load anything. Customers call our pricing fair and upfront.'],
  ['heart', 'Respectful', 'Polite crew, careful with your home, and we clean up after ourselves.'],
  ['truck', 'Equipped', 'A heavy-duty pickup and a big two-axle dump trailer, so big jobs take fewer trips.'],
]

export default function About() {
  const lisa = reviews.find(r => r.name === 'Lisa Sinclair')
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['About', '/about']]} eyebrow="About us" photo={photos.truckTrailer}
        title="Local haulers who show up and do it right"
        lead={`Milly Miles Trucking is a Stafford, Virginia junk removal and hauling company, hauling for neighbors across the region since ${business.since}.`} />
      <section className="section">
        <div className="container split__inner">
          <Reveal className="prose">
            <p className="lead">Milly Miles Trucking is owned and run by Jamil, who most customers know as Milly. It has been hauling since {business.since}. The promise is painted right on the trailer: you call, we haul.</p>
            <p>Milly and his crew handle everything from single-item pickups to whole-house cleanouts, yard and storm debris, construction leftovers, sheds, hot tubs, deliveries and moving help, across Stafford, Fredericksburg and Northern Virginia.</p>
            <p>Customers mention the same things again and again in reviews: the crew is on time, polite and respectful, prices are fair and upfront, and communication is easy. That is the whole business model. It has earned Milly Miles Trucking {business.googleReviewCount} Google reviews, every one of them five stars.</p>
            <p>Milly Miles Trucking is a Black-owned business, proud to serve the communities it calls home. Usable items go to donation drop-offs when it makes sense, and everything else is disposed of properly.</p>
            <p><Link to="/contact">Get a quote</Link> or <a href={business.bookingUrl} target="_blank" rel="noopener">book online</a>.</p>
          </Reveal>
          <Reveal delay={100} className="about__media">
            <Photo p={photos.curbside} sizes="(max-width: 900px) 100vw, 45vw" />
            {lisa && <ReviewCard r={lisa} />}
          </Reveal>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container">
          <div className="section__head section__head--center"><p className="eyebrow">How we work</p><h2 className="section__title">What you can count on</h2></div>
          <div className="values">
            {values.map(([i, t, d], n) => (
              <Reveal key={t} delay={n * 70} className="values__item"><Icon name={i} /><h3>{t}</h3><p>{d}</p></Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
