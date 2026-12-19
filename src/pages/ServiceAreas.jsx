import { Link } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import { areas, business } from '../data/business.js'
import { services } from '../data/services.js'
import { photos } from '../data/images.jsx'
import { Icon, Reveal } from '../components/ui.jsx'
import { CtaBand } from '../components/sections.jsx'

export default function ServiceAreas() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Service Areas', '/service-areas']]} eyebrow="Where we haul" photo={photos.truckTrailer}
        title="Junk removal service areas"
        lead="Based in Stafford, we haul throughout Stafford, Fredericksburg, Spotsylvania, Prince William County, Fairfax County, Alexandria, Arlington, Loudoun County and the Richmond area." />
      <section className="section">
        <div className="container">
          <div className="area-grid">
            {areas.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 2) * 60}>
                <Link to={`/service-areas/${a.slug}`} className="area-card">
                  <h2><Icon name="pin" /> {a.name}{a.home && <em className="area-card__home">Home base</em>}</h2>
                  <p>{a.towns.join(', ')} and nearby.</p>
                  <span className="link-arrow">Junk removal in {a.name} <Icon name="arrow" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="prose narrow mt-lg">
            <h2>Not sure if we come to you?</h2>
            <p>If you are anywhere between Richmond and Northern Virginia, there is a good chance we do. Call or text <a href={business.phoneHref}>{business.phone}</a> with your town and what needs to go.</p>
            <h2>Services available in every area</h2>
            <ul className="inline-links">
              {services.map(s => <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.name}</Link></li>)}
            </ul>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
