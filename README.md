# Milly Miles Trucking — website

React 18 + Vite + Framer Motion, prerendered to static HTML for SEO/AI search.
Same stack as Vigilant Septic Service, Tahoe Tree Titans and Country Stonework.

## Run / build
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs /dist (static HTML for every page + sitemap, robots, llms.txt)
```

## Deploy
GitHub → Vercel (framework Vite, build `npm run build`, output `dist`).
When Milly has a domain, add it under Domains and update `SITE_URL` in `src/data/business.js`.

## Before launch (confirm with Milly)
1. **Forms are live** (Dec 23): leads go through reviewsend-leads (`milly-miles-trucking` client) to Jamilcc@millymilestllc.com.
   visitors are told to call/text or book online. To go live: add `milly-miles-trucking` to
   `clients.js` in the reviewsend-leads Vercel project (`to` = Milly's email, `origins` = every
   domain incl. the .vercel.app URL), redeploy it, then set `LEADS_LIVE = true`.
2. Confirmed Dec 22: email Jamilcc@millymilestllc.com, owner named as Jamil / "Milly", Black-owned,
   Richmond and Loudoun served. Dump trailer rental prices left blank for now.
3. **Holiday giveaway bar** (`src/components/Giveaway.jsx`) hides itself after Dec 24, 2026.
4. **Live FAQ page**: not a ReviewSend client yet. When he signs, add the `/questions` rewrite.

## Photos
All photos are real job photos Milly posted on his Google Business Profile (a shipping label in
the garage photo is blurred). The round logo is cropped from his own business card art.

## Where to edit things
| What | File |
|---|---|
| Phone, hours, Google/Instagram/Facebook links, booking link, service areas | `src/data/business.js` |
| Service pages (copy, FAQs, includes) | `src/data/services.js` |
| Reviews (real Google/Thumbtack reviews, pulled Dec 18 2026) | `src/data/reviews.js` |
| General FAQ + What We Take lists | `src/data/content.js` |
| Photos | `src/data/images.jsx` + `public/images/` |
| Page titles, meta descriptions, schema | `src/seo/meta.js` |
| Colors / fonts | `src/styles.css` (`:root`) |

## Features
- 28 prerendered routes: 11 service pages, 8 area pages, What We Take, Our Work, Reviews, About, FAQ, Contact
- Signature scroll animation: junk loads into the trailer and the rig drives off (`TrailerScroll.jsx`)
- Drag-to-compare attic before/after, load-size picker in the quote form
- "Book online" goes to his live Jobber booking page
- JSON-LD: LocalBusiness/MovingCompany (hours, rating, areas, payments, booking action), Service + FAQPage,
  Review, ImageGallery, BreadcrumbList
- robots.txt welcoming search engines and AI crawlers, llms.txt + llms-full.txt, sitemap.xml
- Mobile call/text/book bar, exit-intent popup, self-hosted fonts
