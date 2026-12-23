import { SITE_URL, business, areas, areaBySlug, areaFaqs } from '../data/business.js'
import { services, serviceBySlug } from '../data/services.js'
import { reviews } from '../data/reviews.js'
import { generalFaqs } from '../data/content.js'
import { gallery, beforeAfter } from '../data/images.jsx'

const BIZ_ID = `${SITE_URL}/#business`
const SITE_ID = `${SITE_URL}/#website`
const OG_IMAGE = `${SITE_URL}/og-milly-miles.jpg`
const PHONE_E164 = '+1-703-220-3486'

export const staticRoutes = [
  '/', '/services', '/what-we-take', '/about', '/reviews', '/our-work', '/service-areas', '/faq', '/contact',
  ...services.map(s => `/services/${s.slug}`),
  ...areas.map(a => `/service-areas/${a.slug}`),
]

const areaServed = () => areas.map(a => ({ '@type': 'AdministrativeArea', name: `${a.full}, Virginia` }))
const ratingNode = () => ({ '@type': 'AggregateRating', ratingValue: business.googleRating, reviewCount: business.googleReviewCount, bestRating: 5, worstRating: 1 })

const localBusiness = () => ({
  '@type': ['LocalBusiness', 'MovingCompany'],
  '@id': BIZ_ID,
  name: business.name,
  legalName: business.legalName,
  url: SITE_URL + '/',
  logo: `${SITE_URL}/icon-512.png`,
  image: [OG_IMAGE, `${SITE_URL}/images/truck-trailer.webp`],
  description: `Milly Miles Trucking is a junk removal and hauling company based in Stafford, Virginia, serving Stafford, Fredericksburg, Spotsylvania, Woodbridge and Prince William County, Fairfax County, Alexandria, Arlington, Loudoun County and Richmond since ${business.since}. Junk removal, furniture and appliance removal, garage, basement, attic and estate cleanouts, construction debris, yard and storm debris, shed and hot tub removal, curbside pickup, deliveries and moving help.`,
  slogan: business.slogan,
  telephone: PHONE_E164,
  email: business.email,
  founder: { '@type': 'Person', name: 'Jamil', alternateName: 'Milly' },
  foundingDate: String(business.since),
  priceRange: '$$',
  paymentAccepted: business.payments.join(', '),
  address: { '@type': 'PostalAddress', addressLocality: business.baseCity, addressRegion: 'VA', addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
  areaServed: areaServed(),
  openingHoursSpecification: business.hours.map(h => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
  aggregateRating: ratingNode(),
  hasMap: business.googleCidUrl,
  sameAs: [business.googleCidUrl, business.instagramUrl, business.facebookUrl],
  potentialAction: { '@type': 'ReserveAction', target: business.bookingUrl, name: 'Book a junk removal pickup' },
  knowsAbout: ['Junk removal', 'Furniture removal', 'Mattress disposal', 'Appliance removal', 'Garage cleanouts', 'Estate cleanouts', 'Construction debris removal', 'Yard waste removal', 'Shed removal', 'Hot tub removal', 'Curbside pickup', 'Hauling'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Junk removal and hauling services',
    itemListElement: services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${SITE_URL}/services/${s.slug}` } })),
  },
})

const website = () => ({ '@type': 'WebSite', '@id': SITE_ID, url: SITE_URL + '/', name: business.name, publisher: { '@id': BIZ_ID }, inLanguage: 'en-US' })

const breadcrumbs = items => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + path })),
})

const faqPage = faqs => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
})

const webPage = (path, title, description, type = 'WebPage') => ({
  '@type': type, '@id': `${SITE_URL}${path}#webpage`, url: SITE_URL + path, name: title, description,
  isPartOf: { '@id': SITE_ID }, about: { '@id': BIZ_ID }, inLanguage: 'en-US',
})

// Only full (non-excerpt) reviews go into schema.
const reviewNodes = list => list.filter(r => !r.excerpt && r.date).map(r => ({
  '@type': 'Review', author: { '@type': 'Person', name: r.name }, datePublished: r.date,
  reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5 }, reviewBody: r.text,
  itemReviewed: { '@id': BIZ_ID },
}))

const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes })
const brand = ' | Milly Miles Trucking'

export function getMeta(path) {
  const p = path.replace(/\/+$/, '') || '/'
  const robots = 'index,follow,max-image-preview:large,max-snippet:-1'
  let title, description, schema

  if (p.startsWith('/services/')) {
    const s = serviceBySlug[p.split('/')[2]]
    if (!s) return notFound()
    title = s.metaTitle + brand
    description = s.metaDescription
    schema = graph(
      webPage(p, title, description),
      {
        '@type': 'Service', '@id': `${SITE_URL}${p}#service`, name: s.name, serviceType: s.name,
        description: s.lead, provider: { '@id': BIZ_ID }, url: SITE_URL + p, areaServed: areaServed(),
        hasOfferCatalog: { '@type': 'OfferCatalog', name: s.name, itemListElement: s.includes.map(i => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: i } })) },
      },
      faqPage(s.faqs),
      breadcrumbs([['Home', '/'], ['Services', '/services'], [s.name, p]]),
    )
    return { title, description, canonical: SITE_URL + p, schema, robots }
  }

  if (p.startsWith('/service-areas/')) {
    const a = areaBySlug[p.split('/')[2]]
    if (!a) return notFound()
    title = `Junk Removal in ${a.name}, VA${brand}`
    description = `Junk removal, cleanouts, furniture and appliance removal and hauling in ${a.towns.slice(0, 4).join(', ')} and across ${a.full}, VA. 5.0★ on Google. Call or text ${business.phone}.`
    schema = graph(webPage(p, title, description), {
      '@type': 'Service', name: `Junk removal in ${a.name}, VA`, serviceType: 'Junk removal', provider: { '@id': BIZ_ID },
      areaServed: [{ '@type': 'AdministrativeArea', name: `${a.full}, Virginia` }, ...a.towns.map(t => ({ '@type': 'Place', name: `${t}, VA` }))],
    }, faqPage(areaFaqs(a)), breadcrumbs([['Home', '/'], ['Service Areas', '/service-areas'], [a.name, p]]))
    return { title, description, canonical: SITE_URL + p, schema, robots }
  }

  switch (p) {
    case '/':
      title = 'Junk Removal in Stafford, VA & Northern Virginia | Milly Miles Trucking'
      description = `Junk removal, cleanouts and hauling in Stafford, Fredericksburg, Woodbridge and Northern Virginia. Same-day service available. 5.0★ from ${business.googleReviewCount} Google reviews. Call or text ${business.phone}.`
      schema = graph(localBusiness(), website(), webPage(p, title, description), faqPage(generalFaqs.slice(0, 6)))
      break
    case '/services':
      title = 'Junk Removal & Hauling Services' + brand
      description = 'Junk removal, furniture and appliance removal, cleanouts, construction and yard debris, shed and hot tub removal, curbside pickup, deliveries, moving help and dump trailer rental.'
      schema = graph(webPage(p, title, description, 'CollectionPage'), {
        '@type': 'ItemList', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: `${SITE_URL}/services/${s.slug}` })),
      }, breadcrumbs([['Home', '/'], ['Services', p]]))
      break
    case '/what-we-take':
      title = 'What We Take: Junk Removal Item List' + brand
      description = 'Everything Milly Miles Trucking hauls: furniture, mattresses, appliances, household junk, yard waste, sheds, hot tubs and construction debris, plus items to ask about first.'
      schema = graph(webPage(p, title, description), breadcrumbs([['Home', '/'], ['What We Take', p]]))
      break
    case '/about':
      title = 'About Milly Miles Trucking' + brand
      description = `Milly Miles Trucking is a local, Black-owned junk removal and hauling company in Stafford, VA, serving Northern Virginia since ${business.since}. ${business.googleReviewCount} five-star Google reviews.`
      schema = graph(webPage(p, title, description, 'AboutPage'), localBusiness(), breadcrumbs([['Home', '/'], ['About', p]]))
      break
    case '/reviews':
      title = 'Reviews: 5.0★ from 74 Google Reviews' + brand
      description = `Read what customers say about Milly Miles Trucking: ${business.googleRating.toFixed(1)} stars from ${business.googleReviewCount} Google reviews, every one five stars.`
      schema = graph(webPage(p, title, description), {
        '@type': ['LocalBusiness', 'MovingCompany'], '@id': BIZ_ID, name: business.name,
        aggregateRating: ratingNode(), review: reviewNodes(reviews),
      }, breadcrumbs([['Home', '/'], ['Reviews', p]]))
      break
    case '/our-work':
      title = 'Our Work: Real Junk Removal Jobs' + brand
      description = 'Photos of real Milly Miles Trucking jobs: an attic cleanout before and after, garage cleanouts, curbside pickups, debris loads, a wood pile and a shed removal.'
      schema = graph(webPage(p, title, description, 'CollectionPage'), {
        '@type': 'ImageGallery', name: 'Milly Miles Trucking job photos', url: SITE_URL + p, about: { '@id': BIZ_ID },
        image: [beforeAfter.before, beforeAfter.after, ...gallery.map(g => g.p)].map(img => ({
          '@type': 'ImageObject', contentUrl: SITE_URL + img.id, caption: img.alt, width: img.w, height: img.h,
          creator: { '@id': BIZ_ID }, copyrightHolder: { '@id': BIZ_ID },
        })),
      }, breadcrumbs([['Home', '/'], ['Our Work', p]]))
      break
    case '/service-areas':
      title = 'Service Areas: Stafford to Northern Virginia' + brand
      description = 'Junk removal in Stafford, Fredericksburg, Spotsylvania, Woodbridge and Prince William County, Fairfax County, Alexandria, Arlington, Loudoun County and Richmond, VA.'
      schema = graph(webPage(p, title, description), {
        '@type': 'ItemList', itemListElement: areas.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.name, url: `${SITE_URL}/service-areas/${a.slug}` })),
      }, breadcrumbs([['Home', '/'], ['Service Areas', p]]))
      break
    case '/faq':
      title = 'Junk Removal FAQ' + brand
      description = 'Answers about junk removal pricing, same-day pickup, what we take, payment, cleanouts and hauling from Milly Miles Trucking in Stafford, VA.'
      schema = graph(webPage(p, title, description), faqPage([...generalFaqs, ...services.flatMap(s => s.faqs)]), breadcrumbs([['Home', '/'], ['FAQ', p]]))
      break
    case '/contact':
      title = 'Get a Junk Removal Quote' + brand
      description = `Get a junk removal quote from Milly Miles Trucking. Call or text ${business.phone}, text photos, or book online. ${business.hoursText}.`
      schema = graph(webPage(p, title, description, 'ContactPage'), breadcrumbs([['Home', '/'], ['Contact', p]]))
      break
    default:
      return notFound()
  }
  return { title, description, canonical: SITE_URL + (p === '/' ? '/' : p), schema, robots }
}

function notFound() {
  return { title: 'Page Not Found' + brand, description: 'This page could not be found.', canonical: null, schema: null, robots: 'noindex,follow' }
}

export function headTags(path) {
  const m = getMeta(path)
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${m.robots}" />`,
    m.canonical && `<link rel="canonical" href="${m.canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Milly Miles Trucking" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    m.canonical && `<meta property="og:url" content="${m.canonical}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    m.schema && `<script type="application/ld+json">${JSON.stringify(m.schema).replace(/</g, '\\u003c')}</script>`,
  ]
  return tags.filter(Boolean).join('\n    ')
}
