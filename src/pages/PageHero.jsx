import { Breadcrumbs } from '../components/ui.jsx'

export default function PageHero({ crumbs, eyebrow, title, lead, photo, children }) {
  return (
    <section className={`page-hero ${photo ? 'page-hero--photo' : ''}`}>
      {photo && <div className="page-hero__bg" aria-hidden="true"><img src={photo.id} alt="" width={photo.w} height={photo.h} fetchpriority="high" /></div>}
      <div className="container page-hero__inner">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {eyebrow && <p className="eyebrow eyebrow--light">{eyebrow}</p>}
        <h1>{title}</h1>
        {lead && <p className="page-hero__lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}
