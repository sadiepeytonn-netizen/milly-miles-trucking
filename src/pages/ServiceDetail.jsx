import { Link, useParams } from 'react-router-dom'
import { serviceBySlug, PROCESS } from '../data/services.js'
import { business, areas } from '../data/business.js'
import { reviews } from '../data/reviews.js'
import { photos, Photo } from '../data/images.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { ReviewCard, CtaBand } from '../components/sections.jsx'
import { Icon, Reveal, Faq, CallButton, BookButton } from '../components/ui.jsx'
import PageHero from './PageHero.jsx'
import NotFound from './NotFound.jsx'

export default function ServiceDetail() {
  const { slug } = useParams()
  const s = serviceBySlug[slug]
  if (!s) return <NotFound />
  const review = reviews.find(r => s.hints.some(h => r.text.toLowerCase().includes(h.toLowerCase()))) || reviews[0]

  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Services', '/services'], [s.name, `/services/${s.slug}`]]}
        eyebrow="Milly Miles Trucking · Stafford, VA" title={s.h1} lead={s.lead} photo={photos[s.photo]}>
        <div className="hero__btns">
          <CallButton className="btn btn--accent" label={`Call ${business.phone}`} />
          <BookButton />
        </div>
      </PageHero>

      <section className="section">
        <div className="container detail">
          <article className="detail__main prose">
            {s.body.map((p, i) => <p key={i} className={i === 0 ? 'lead' : ''}>{p}</p>)}

            <figure className="detail__fig">
              <Photo p={photos[s.photo]} sizes="(max-width: 1000px) 100vw, 700px" />
              <figcaption>{photos[s.photo].alt}. Real Milly Miles job photo.</figcaption>
            </figure>

            <h2>What we haul</h2>
            <ul className="checks checks--grid">
              {s.includes.map(i => <li key={i}><Icon name="check" /> {i}</li>)}
            </ul>

            <h2>Sound familiar?</h2>
            <ul className="signs">
              {s.signs.map(i => <li key={i}>{i}</li>)}
            </ul>

            <h2>How it works</h2>
            <ol className="process">
              {PROCESS.map(([t, d], i) => (
                <Reveal as="li" key={t} delay={i * 70}><span>{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></Reveal>
              ))}
            </ol>

            {review && (
              <>
                <h2>From a customer</h2>
                <ReviewCard r={review} big />
              </>
            )}

            <Faq items={s.faqs} title={`${s.name}: common questions`} />

            <h2>Related services</h2>
            <div className="related">
              {s.related.map(r => serviceBySlug[r]).filter(Boolean).map(r => (
                <Link key={r.slug} to={`/services/${r.slug}`} className="related__item">
                  <Icon name={r.icon} /><span><strong>{r.name}</strong><small>{r.short}</small></span><Icon name="arrow" />
                </Link>
              ))}
            </div>

            <h2>Where we offer {s.name.toLowerCase()}</h2>
            <p>
              Available throughout{' '}
              {areas.map((a, i) => (
                <span key={a.slug}>{i > 0 && (i === areas.length - 1 ? ' and ' : ', ')}<Link to={`/service-areas/${a.slug}`}>{a.name}</Link></span>
              ))}, including {areas[0].towns.slice(0, 3).join(', ')}, Woodbridge, Dumfries and Dale City.
            </p>
          </article>

          <aside className="detail__aside" id="request">
            <div className="card sticky">
              <h2 className="card__title">Get a price on {s.name.toLowerCase()}</h2>
              <ContactForm source={`${s.name} page`} defaultService={s.name} />
            </div>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
