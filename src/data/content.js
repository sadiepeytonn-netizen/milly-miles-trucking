import { business } from './business.js'

const P = business.phone

export const generalFaqs = [
  ['How much does junk removal cost?', `Pricing depends on how much of the trailer your items fill and what they are, from a single item up to a full load. The fastest way to get a price is to text a few photos to ${P}. You will know the price before anything is loaded.`],
  ['Do you offer same-day junk removal?', 'Yes, same-day service is currently available in Stafford and Woodbridge, and elsewhere when the schedule allows. Call or text early in the day for the best chance.'],
  ['What areas do you serve?', 'Stafford, Fredericksburg, Spotsylvania, Woodbridge and the rest of Prince William County, Fairfax County, Alexandria, Arlington, Loudoun County and the Richmond area.'],
  ['What are your hours?', `${business.hours.map(h => `${h.label}: ${h.text}`).join('. ')}. You can request a pickup online any time.`],
  ['Do I need to carry anything outside?', 'No. We pick up from inside the house, garage, basement, attic, shed or backyard. If it is already at the curb, curbside pickup is even quicker.'],
  ['What will you not take?', 'Most household, yard and construction items are fine. Hazardous materials and specialty items need to be cleared with us first, so text a photo or send a request and we will let you know.'],
  ['What happens to my stuff?', 'Items are hauled away for proper disposal, recycling, or donation drop-off when they are still usable.'],
  ['How do I pay?', `We accept ${business.payments.slice(0, -1).join(', ')} and ${business.payments.at(-1)}.`],
  ['How long have you been in business?', `Milly Miles Trucking has been hauling around Stafford and Northern Virginia since ${business.since}.`],
  ['Can I book online?', 'Yes. Use the Book Online button to request a pickup through our booking page, or call or text if you would rather talk to someone.'],
]

// What-we-take guide (/what-we-take)
export const takeGroups = [
  { title: 'Furniture', icon: 'sofa', items: ['Couches & sectionals', 'Mattresses & box springs', 'Dressers & desks', 'Tables & chairs', 'Bed frames', 'Office furniture', 'Patio furniture', 'Rugs'] },
  { title: 'Appliances', icon: 'fridge', items: ['Refrigerators & freezers', 'Washers & dryers', 'Stoves & ovens', 'Dishwashers', 'Water heaters', 'AC units', 'Microwaves', 'Grills'] },
  { title: 'Household junk', icon: 'boxes', items: ['Boxes & bins', 'Bagged trash', 'Clothes & toys', 'TVs & electronics', 'Exercise equipment', 'Holiday decorations', 'Books & paper', 'General clutter'] },
  { title: 'Yard & outdoor', icon: 'leaf', items: ['Leaves & yard waste', 'Branches & brush', 'Storm debris', 'Wood piles', 'Sheds', 'Hot tubs', 'Playsets', 'Fencing'] },
  { title: 'Construction debris', icon: 'hammer', items: ['Drywall', 'Cabinets & counters', 'Tile & flooring', 'Roofing', 'Lumber', 'Concrete & block', 'Soil & gravel', 'Doors & windows'] },
]
export const askFirst = ['Hazardous materials', 'Paint, oil and chemicals', 'Propane tanks', 'Very heavy loads of concrete or soil', 'Specialty items']
