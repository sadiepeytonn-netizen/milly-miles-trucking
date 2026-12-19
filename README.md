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
1. **Forms are in demo mode** (`LEADS_LIVE = false` in `src/lib/sendLead.js`). Nothing is sent;
   visitors are told to call/text or book online. To go live: add `milly-miles-trucking` to
   `clients.js` in the reviewsend-leads Vercel project (`to` = Milly's email, `origins` = every
   domain incl. the .vercel.app URL), redeploy it, then set `LEADS_LIVE = true`.
2. **Email**: not published yet (`email` in `business.js`).
3. **Owner name**: the site says "Milly". Confirm how he wants to be named (Jamil? both?).
4. **Black-owned**: taken from his Google Business Profile attribute. Confirm he wants it on the site.
5. **Dump trailer rental**: listed without prices. Confirm size, rental period, weight allowance and rates.
6. **Service areas**: from his Jobber site (Stafford, Fredericksburg, Spotsylvania, Prince William,
   Fairfax, Alexandria, Arlington, Loudoun, Richmond). Confirm Richmond and Loudoun.
7. **Holiday giveaway bar** (`src/components/Giveaway.jsx`) hides itself after Dec 24, 2026.
8. **Live FAQ page**: not a ReviewSend client yet. When he signs, add the `/questions` rewrite.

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
