import PageHero from './PageHero.jsx'
import { reviews } from '../data/reviews.js'
import { business } from '../data/business.js'
import { ReviewCard, CtaBand } from '../components/sections.jsx'
import { Icon, Stars, Reveal } from '../components/ui.jsx'

export default function ReviewsPage() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Reviews', '/reviews']]} eyebrow="Reviews" title="74 reviews. Every one five stars."
        lead={`Milly Miles Trucking is rated ${business.googleRating.toFixed(1)} on Google from ${business.googleReviewCount} reviews, with no rating under five stars. Here are a few, in customers' own words.`}>
        <div className="hero__btns">
          <a className="btn btn--accent" href={business.googleReviewsUrl} target="_blank" rel="noopener"><Icon name="google" /> Read them all on Google</a>
        </div>
      </PageHero>
      <section className="section section--paper">
        <div className="container">
          <div className="rating-summary"><span className="rating-summary__num">5.0</span><Stars /><span>{business.googleReviewCount} Google reviews · 25 Thumbtack reviews, also 5.0</span></div>
          <div className="reviews-masonry">
            {reviews.map((r, i) => <Reveal key={r.name} delay={(i % 3) * 60}><ReviewCard r={r} /></Reveal>)}
          </div>
          <p className="muted center">Reviews marked “excerpt” are shortened by the review site. Read the full versions on Google and Thumbtack.</p>
        </div>
      </section>
      <CtaBand title="Be our next five-star review" />
    </>
  )
}
