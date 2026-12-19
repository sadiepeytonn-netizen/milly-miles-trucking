// Real photos posted by Milly Miles Trucking on their Google Business Profile.
// The garage photo has a shipping label blurred for the customer's privacy.
export const photos = {
  truckTrailer: { id: '/images/truck-trailer.webp', w: 1166, h: 874, alt: 'Milly Miles Trucking pickup truck towing the orange and black dump trailer in a Virginia neighborhood' },
  curbside: { id: '/images/curbside-pickup.webp', w: 1166, h: 874, alt: 'Milly Miles dump trailer parked next to a curbside pile of cabinets, a mattress, bags and boxes' },
  garageBefore: { id: '/images/garage-before.webp', w: 1166, h: 875, alt: 'Garage filled with furniture, cushions, boxes and a mattress before a cleanout' },
  garageCleanout: { id: '/images/garage-cleanout.webp', w: 662, h: 885, alt: 'Packed garage with boxes and a lawn mower in the driveway before junk removal' },
  atticBefore: { id: '/images/attic-before.webp', w: 1166, h: 874, alt: 'Attic cluttered with boxes, bins and holiday decorations before a cleanout' },
  atticCleared: { id: '/images/attic-cleared.webp', w: 1166, h: 874, alt: 'The same attic after the cleanout, empty floor boards and insulation' },
  woodPile: { id: '/images/yard-wood-pile.webp', w: 1166, h: 874, alt: 'Large old wood pile and stumps in a wooded backyard waiting to be cleared' },
  shed: { id: '/images/shed-removal.webp', w: 618, h: 884, alt: 'Backyard shed with doors open ready for removal' },
  trailerDebris: { id: '/images/trailer-debris.webp', w: 662, h: 885, alt: 'Dump trailer loaded with old deck boards, lumber and tarps' },
}

export const src = p => p.id

export function Photo({ p, className = '', eager = false, alt, sizes }) {
  return (
    <img className={className} src={p.id} alt={alt ?? p.alt} width={p.w} height={p.h} sizes={sizes}
      loading={eager ? 'eager' : 'lazy'} decoding="async" {...(eager ? { fetchpriority: 'high' } : {})} />
  )
}

// Gallery for /our-work. Before/after pairs are the same space photographed by the crew.
export const beforeAfter = { before: photos.atticBefore, after: photos.atticCleared, caption: 'Attic cleanout: before and after' }
export const gallery = [
  { p: photos.truckTrailer, caption: 'The rig: pickup and 2-axle dump trailer' },
  { p: photos.curbside, caption: 'Curbside pickup with the dump trailer' },
  { p: photos.trailerDebris, caption: 'Old deck boards and remodel debris' },
  { p: photos.garageBefore, caption: 'Garage cleanout, before we started' },
  { p: photos.garageCleanout, caption: 'Packed garage cleanout' },
  { p: photos.woodPile, caption: 'Backyard wood pile and stump debris' },
  { p: photos.shed, caption: 'Shed removal' },
]
