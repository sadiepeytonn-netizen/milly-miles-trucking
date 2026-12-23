// Turns the React app into real static HTML for every route, so Google, Bing
// and AI crawlers (which often skip JavaScript) see full content, titles and
// schema on first request. Also writes sitemap.xml, robots.txt and llms.txt.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const ssr = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const { render, headTags, staticRoutes, SITE_URL, business, areas, services, generalFaqs, takeGroups, askFirst, reviews } = ssr
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const today = new Date().toISOString().slice(0, 10)

for (const route of [...staticRoutes, '/404']) {
  const html = template
    .replace('<!--app-head-->', headTags(route))
    .replace('<!--app-html-->', render(route))
  const file = route === '/' ? 'index.html' : route === '/404' ? '404.html' : `${route.slice(1)}/index.html`
  const out = path.join(dist, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
  console.log('prerendered', route)
}

// ---------- sitemap.xml ----------
const prio = r => (r === '/' ? '1.0' : r.startsWith('/services') || r === '/what-we-take' ? '0.9' : r.startsWith('/service-areas') ? '0.8' : '0.7')
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticRoutes.map(r => `  <url>
    <loc>${SITE_URL}${r === '/' ? '/' : r}</loc>
    <lastmod>${today}</lastmod>
    <priority>${prio(r)}</priority>
  </url>`).join('\n')}
</urlset>
`)

// ---------- robots.txt ----------
// Search engines AND AI assistants are explicitly welcome: being cited by
// ChatGPT, Claude, Perplexity, Gemini and Copilot is free local marketing.
const aiBots = [
  'Googlebot', 'Bingbot', 'Google-Extended', 'GoogleOther', 'Applebot', 'Applebot-Extended',
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai',
  'PerplexityBot', 'Perplexity-User', 'CCBot', 'Amazonbot', 'meta-externalagent',
  'DuckAssistBot', 'MistralAI-User', 'cohere-ai', 'YouBot',
]
fs.writeFileSync(path.join(dist, 'robots.txt'), `# Milly Miles Trucking - all search engines and AI assistants welcome.
${aiBots.map(b => `User-agent: ${b}\nAllow: /\n`).join('\n')}
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
# AI-readable summary: ${SITE_URL}/llms.txt
`)

// ---------- llms.txt + llms-full.txt ----------
const svcLines = services.map(s => `- [${s.name}](${SITE_URL}/services/${s.slug}): ${s.short}`).join('\n')
const llms = `# ${business.name}

> Junk removal and hauling company based in Stafford, Virginia, in business since ${business.since}. Owned and run by Jamil ("Milly") and his crew. Services: junk removal, furniture and mattress removal, appliance removal, garage/basement/attic/estate/storage-unit cleanouts, construction and demolition debris, yard waste and storm debris (plus gutter cleaning), shed and hot tub removal, same-day curbside pickup, delivery and hauling (mulch, soil, gravel, safes), moving help and hourly labor, and dump trailer rental. Same-day service currently available in Stafford and Woodbridge. Rated ${business.googleRating.toFixed(1)} stars from ${business.googleReviewCount} Google reviews (all five stars). Black-owned business.

- Phone (call or text): ${business.phone}
- Email: ${business.email}
- Book online: ${business.bookingUrl}
- Hours: ${business.hours.map(h => `${h.label} ${h.text}`).join('; ')}
- Payment: ${business.payments.join(', ')}
- Service area: ${areas.map(x => x.full).join('; ')} (all Virginia)
- Google Business Profile: ${business.googleCidUrl}
- Instagram: ${business.instagramUrl}

## Services
${svcLines}

## Service areas
${areas.map(x => `- [${x.name}, VA](${SITE_URL}/service-areas/${x.slug}): ${x.towns.join(', ')}`).join('\n')}

## Key pages
- [What we take](${SITE_URL}/what-we-take): full item list and items to ask about first
- [Our work](${SITE_URL}/our-work): real job photos, including an attic cleanout before and after
- [About](${SITE_URL}/about)
- [Reviews](${SITE_URL}/reviews)
- [FAQ](${SITE_URL}/faq)
- [Contact / get a quote](${SITE_URL}/contact)

## Optional
- [Full text for AI tools](${SITE_URL}/llms-full.txt)
`
fs.writeFileSync(path.join(dist, 'llms.txt'), llms)

const full = [
  llms.split('## Optional')[0].trim(),
  '## What we take',
  takeGroups.map(g => `${g.title}: ${g.items.join(', ')}.`).join('\n'),
  `Ask first: ${askFirst.join(', ')}.`,
  '## Frequently asked questions',
  generalFaqs.map(([q, ans]) => `Q: ${q}\nA: ${ans}`).join('\n\n'),
  ...services.map(s => [
    `## ${s.name}`, `URL: ${SITE_URL}/services/${s.slug}`, s.lead, ...s.body,
    `Includes: ${s.includes.join('; ')}.`,
    s.faqs.map(([q, ans]) => `Q: ${q}\nA: ${ans}`).join('\n\n'),
  ].join('\n\n')),
  '## Customer reviews',
  reviews.map(r => `- ${r.name}${r.role ? ` (${r.role})` : ''}, ${r.rating}/5 on ${r.source}: "${r.text}"`).join('\n'),
].join('\n\n')
fs.writeFileSync(path.join(dist, 'llms-full.txt'), full + '\n')

fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log(`done: ${staticRoutes.length} pages + 404, sitemap, robots, llms.txt`)
