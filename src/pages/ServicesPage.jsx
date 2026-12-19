import { Link } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import { services } from '../data/services.js'
import { photos, Photo } from '../data/images.jsx'
import { Icon, Reveal } from '../components/ui.jsx'
import { CtaBand } from '../components/sections.jsx'

export default function ServicesPage() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Services', '/services']]} eyebrow="What we do" photo={photos.curbside}
        title="Junk removal & hauling services"
        lead="From a single mattress to a whole-house cleanout, plus yard debris, construction leftovers, sheds, hot tubs, deliveries and moving help." />
      <section className="section">
        <div className="container svc-list">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 60}>
              <article className="svc-row">
                <Link to={`/services/${s.slug}`} className="svc-row__img" tabIndex="-1" aria-hidden="true">
                  <Photo p={photos[s.photo]} sizes="(max-width: 700px) 100vw, 280px" alt="" />
                  <span className="svc-row__icon"><Icon name={s.icon} /></span>
                </Link>
                <div>
                  <h2><Link to={`/services/${s.slug}`}>{s.name}</Link></h2>
                  <p>{s.lead}</p>
                  <ul className="svc-row__tags">{s.includes.slice(0, 4).map(t => <li key={t}>{t}</li>)}</ul>
                  <Link to={`/services/${s.slug}`} className="link-arrow">{s.name} details <Icon name="arrow" /></Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  )
}
