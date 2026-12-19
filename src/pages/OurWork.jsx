import PageHero from './PageHero.jsx'
import { photos, gallery, beforeAfter } from '../data/images.jsx'
import BeforeAfter from '../components/BeforeAfter.jsx'
import { Reveal } from '../components/ui.jsx'
import { CtaBand } from '../components/sections.jsx'

export default function OurWork() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Our Work', '/our-work']]} eyebrow="Our work" photo={photos.trailerDebris}
        title="Real jobs, real photos"
        lead="Garages, attics, curbside piles, wood piles, sheds and debris loads from around Stafford and Northern Virginia. No stock photos." />
      <section className="section">
        <div className="container">
          <div className="narrow"><BeforeAfter {...beforeAfter} /></div>
          <div className="gallery">
            {gallery.map((g, i) => (
              <Reveal as="figure" key={g.p.id} delay={(i % 3) * 60} className={`gallery__item ${g.p.h > g.p.w ? 'is-tall' : ''}`}>
                <img src={g.p.id} alt={g.p.alt} width={g.p.w} height={g.p.h} loading="lazy" />
                <figcaption>{g.caption}</figcaption>
              </Reveal>
            ))}
          </div>
          <p className="muted center">More photos and videos on <a href="https://www.instagram.com/millymiles_trucking/" target="_blank" rel="noopener">Instagram @millymiles_trucking</a>.</p>
        </div>
      </section>
      <CtaBand title="Your before photo goes here" text="Text us a picture of the pile and get a price." />
    </>
  )
}
