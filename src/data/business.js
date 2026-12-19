// Single source of truth for business facts. Update here and every page, schema
// block, sitemap and llms.txt picks it up on the next build.
// Sources: Google Business Profile, millymilestrucking.jobbersites.com, Instagram
// @millymiles_trucking and Thumbtack (all checked Dec 18, 2026).
export const SITE_URL = 'https://milly-miles-trucking.vercel.app'

const CID = '5087002803685234017'

export const business = {
  name: 'Milly Miles Trucking',
  legalName: 'Milly Miles Trucking LLC',
  owner: 'Milly',
  tagline: 'You call, we haul.',
  slogan: 'You call, we haul.',
  since: 2021,
  phone: '(703) 220-3486',
  phoneHref: 'tel:+17032203486',
  smsHref: 'sms:+17032203486',
  // TODO: confirm Milly's email (the Jobber site hides it). Not shown until confirmed.
  email: '',
  hoursText: 'Mon–Fri 8 AM–5 PM · Sat & Sun 8 AM–2 PM',
  hoursShort: '7 days a week',
  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00', label: 'Monday – Friday', text: '8:00 AM – 5:00 PM' },
    { days: ['Saturday', 'Sunday'], opens: '08:00', closes: '14:00', label: 'Saturday & Sunday', text: '8:00 AM – 2:00 PM' },
  ],
  // Service-area business: Google shows no street address, so none is published.
  baseCity: 'Stafford',
  region: 'Stafford, Fredericksburg & Northern Virginia',
  geo: { lat: 38.5909399, lng: -77.606167 },
  googleRating: 5.0,
  googleReviewCount: 74,
  googleCidUrl: `https://maps.google.com/?cid=${CID}`,
  googleReviewsUrl: `https://maps.google.com/?cid=${CID}`,
  bookingUrl: 'https://clienthub.getjobber.com/hubs/35cf0712-01b7-4be1-8c9e-00f376648fc5/public/requests/1717191/new',
  clientHubUrl: 'https://clienthub.getjobber.com/client_hubs/35cf0712-01b7-4be1-8c9e-00f376648fc5/login/new',
  instagramUrl: 'https://www.instagram.com/millymiles_trucking/',
  facebookUrl: 'https://www.facebook.com/MillyTm21/',
  payments: ['Cash', 'Zelle', 'Cash App', 'Apple Pay'],
  trailerYards: 15,
}

// Each area gets its own page at /service-areas/<slug>.
export const areas = [
  {
    slug: 'stafford-va',
    name: 'Stafford',
    full: 'Stafford County',
    home: true,
    towns: ['Stafford', 'Aquia Harbour', 'Garrisonville', 'North Stafford', 'Falmouth', 'Hartwood', 'Widewater', 'Brooke', 'Embrey Mill', 'Austin Ridge'],
    intro: 'Stafford is home base, from Aquia Harbour and Garrisonville down to Falmouth, and it is one of the areas where we currently offer same-day service.',
    detail: 'Stafford neighborhoods are full of garages that filled up faster than anyone planned, sheds that have seen better days and move-outs that happen on short notice around Quantico and the Route 1 corridor. We clear all of it: full-load junk removal, curbside pickups, appliance and furniture hauling, yard debris and construction leftovers.',
  },
  {
    slug: 'fredericksburg-va',
    name: 'Fredericksburg',
    full: 'City of Fredericksburg',
    towns: ['Downtown Fredericksburg', 'College Heights', 'Mayfield', 'Fall Hill', 'Snowden', 'Idlewild', 'Central Park area', 'Cowan Boulevard'],
    intro: 'Fredericksburg is a short drive down Route 1 or I-95, and it is where a lot of our biggest cleanouts happen, from older homes downtown to newer neighborhoods off Cowan Boulevard.',
    detail: 'We handle large-scale junk removal and debris clearing in Fredericksburg, patio and backyard cleanups, estate and move-out cleanouts, and landlord turnovers. Older homes here often come with attics and basements that have not been emptied in decades; we carry it all out so you do not have to.',
  },
  {
    slug: 'spotsylvania-va',
    name: 'Spotsylvania',
    full: 'Spotsylvania County',
    towns: ['Spotsylvania Courthouse', 'Lee Hill', 'Massaponax', 'Chancellor', 'Salem Church', 'Lake Wilderness', 'Thornburg', 'Partlow'],
    intro: 'Spotsylvania County is right next door, from Salem Church and Chancellor out to Massaponax and Lee Hill.',
    detail: 'Bigger lots mean bigger jobs: wood piles, brush and branches, old sheds, hot tubs and swing sets, plus the usual garage and basement cleanouts. Our dump trailer is built for full loads, so most Spotsylvania jobs are done in one trip.',
  },
  {
    slug: 'prince-william-county-va',
    name: 'Prince William County',
    full: 'Prince William County',
    towns: ['Woodbridge', 'Dumfries', 'Triangle', 'Dale City', 'Lake Ridge', 'Montclair', 'Manassas', 'Gainesville', 'Haymarket', 'Occoquan'],
    intro: 'Woodbridge, Dumfries, Dale City and the rest of Prince William County are a quick run up I-95 from Stafford, and one of the areas we serve most.',
    detail: 'Townhome garages, apartment move-outs, storage units and HOA-friendly curbside pickups make up a lot of our Prince William work, along with furniture and appliance removal and renovation debris for contractors and landlords.',
  },
  {
    slug: 'fairfax-county-va',
    name: 'Fairfax County',
    full: 'Fairfax County',
    towns: ['Fairfax', 'Springfield', 'Burke', 'Lorton', 'Annandale', 'Chantilly', 'Centreville', 'Reston', 'Herndon', 'Fairfax Station'],
    intro: 'We serve Fairfax County from Lorton and Springfield up through Burke, Fairfax, Centreville and Reston.',
    detail: 'Fairfax jobs tend to be full-house cleanouts, estate cleanouts for families and realtors, office furniture and appliance removal, and remodel debris. Book ahead for a set time window, or ask about same-day availability.',
  },
  {
    slug: 'alexandria-arlington-va',
    name: 'Alexandria & Arlington',
    full: 'Alexandria and Arlington',
    towns: ['Old Town Alexandria', 'Del Ray', 'Kingstowne', 'Rose Hill', 'Huntington', 'Arlington', 'Clarendon', 'Shirlington', 'Crystal City', 'Ballston'],
    intro: 'Closer in, we haul from Alexandria and Arlington homes, condos and apartments, from Kingstowne and Old Town up to Shirlington and Ballston.',
    detail: 'Tight streets, condo loading docks and walk-up apartments are routine for us. We do the carrying, stairs included, and leave the space swept.',
  },
  {
    slug: 'loudoun-county-va',
    name: 'Loudoun County',
    full: 'Loudoun County',
    towns: ['Leesburg', 'Ashburn', 'Sterling', 'South Riding', 'Aldie', 'Brambleton', 'Purcellville', 'Lansdowne'],
    intro: 'Loudoun County is on the list too, from Sterling and Ashburn out to Leesburg and South Riding.',
    detail: 'Book a full-load cleanout, a garage or basement clear-out, or furniture and appliance removal. For Loudoun jobs we usually schedule ahead so the trailer arrives in a set window.',
  },
  {
    slug: 'richmond-va',
    name: 'Richmond',
    full: 'Richmond area',
    towns: ['Richmond', 'Ashland', 'Glen Allen', 'Mechanicsville', 'Henrico', 'Chesterfield'],
    intro: 'We also take bigger jobs down I-95 in the Richmond area.',
    detail: 'Estate cleanouts, property cleanouts and large debris loads in and around Richmond are scheduled ahead. Call or text with photos and we will tell you how many loads it looks like.',
  },
]

export const areaBySlug = Object.fromEntries(areas.map(a => [a.slug, a]))
export const allTowns = areas.flatMap(a => a.towns)

export const areaFaqs = a => [
  [`Do you offer junk removal in ${a.name}?`, `Yes. We pick up throughout ${a.full}, including ${a.towns.slice(0, 5).join(', ')} and nearby. Call or text ${business.phone} if you are not sure about your street.`],
  [`Can you come the same day in ${a.towns[0]}?`, a.home
    ? `Often, yes. Stafford is home base, so same-day and next-day pickups are common. Call or text early in the day for the best chance.`
    : `When the schedule allows, yes. Call or text ${business.phone} with what you need hauled and we will tell you the soonest time we can be there.`],
  [`How do I get a price for junk removal in ${a.name}?`, `Text a few photos to ${business.phone}, call, or book online. Pricing depends on how much of the trailer your items fill, and you will know the price before we load anything.`],
]
