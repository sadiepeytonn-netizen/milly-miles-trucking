import { Link, useParams } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import { areaBySlug, business, areaFaqs } from '../data/business.js'
import { services } from '../data/services.js'
import { reviews } from '../data/reviews.js'
import { photos } from '../data/images.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { ServiceGrid, ReviewCard, CtaBand } from '../components/sections.jsx'
import { Icon, CallButton, BookButton, Faq } from '../components/ui.jsx'
import NotFound from './NotFound.jsx'

const heroFor = a => (a.home ? photos.truckTrailer : ['fredericksburg-va', 'spotsylvania-va'].includes(a.slug) ? photos.woodPile : photos.curbside)

export default function AreaDetail() {
  const { slug } = useParams()
  const a = areaBySlug[slug]
  if (!a) return <NotFound />
  const review = reviews.filter(r => r.featured)[Object.keys(areaBySlug).indexOf(slug) % 6]
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Service Areas', '/service-areas'], [a.name, `/service-areas/${a.slug}`]]}
        eyebrow={`${a.full}, Virginia`} photo={heroFor(a)}
        title={`Junk removal in ${a.name}, VA`}
        lead={`Junk removal, cleanouts, furniture and appliance removal, yard debris and hauling in ${a.towns.slice(0, 4).join(', ')} and across ${a.full}.`}>
        <div className="hero__btns">
          <CallButton className="btn btn--accent" label={`Call ${business.phone}`} />
          <BookButton />
        </div>
      </PageHero>
      <section className="section">
        <div className="container detail">
          <article className="detail__main prose">
            <p className="lead">{a.intro}</p>
            <p>{a.detail}</p>
            <h2>Neighborhoods and towns we serve</h2>
            <ul className="town-list">{a.towns.map(t => <li key={t}><Icon name="pin" /> {t}</li>)}</ul>
            <h2>Services in {a.name}</h2>
            <ul className="checks checks--grid">
              {services.map(s => <li key={s.slug}><Icon name="check" /> <Link to={`/services/${s.slug}`}>{s.name}</Link></li>)}
            </ul>
            {review && <><h2>From a customer</h2><ReviewCard r={review} big /></>}
            <Faq items={areaFaqs(a)} title={`${a.name} junk removal FAQ`} />
          </article>
          <aside className="detail__aside" id="request">
            <div className="card sticky">
              <h2 className="card__title">Get a price in {a.name}</h2>
              <ContactForm source={`${a.name} page`} />
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container">
          <div className="section__head"><h2 className="section__title">Popular in {a.name}</h2></div>
          <ServiceGrid items={services.slice(0, 6)} />
        </div>
      </section>
      <CtaBand title={`Junk in ${a.name}? We haul it.`} />
    </>
  )
}
