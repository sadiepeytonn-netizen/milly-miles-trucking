import { Link } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import { ServiceGrid } from '../components/sections.jsx'
export default function NotFound() {
  return (
    <>
      <PageHero title="This page got hauled away" lead="It is not here anymore, but we can still haul your junk. Pick a service below or head home.">
        <div className="hero__btns"><Link to="/" className="btn btn--accent">Go home</Link></div>
      </PageHero>
      <section className="section"><div className="container"><ServiceGrid /></div></section>
    </>
  )
}
