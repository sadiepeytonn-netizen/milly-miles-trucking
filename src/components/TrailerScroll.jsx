import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { business } from '../data/business.js'

// Signature animation: scroll to load the trailer. Junk flies from the driveway
// pile into the Milly Miles dump trailer, the load gauge fills, then the rig
// drives off and leaves a clean driveway. Pure SVG, scroll-linked.

const GROUND = 340
const FLOOR = 296          // trailer bed floor
const lerp = (a, b, t) => a + (b - a) * t
const clamp = t => Math.max(0, Math.min(1, t))

/* ---------- junk items, each drawn around its bottom-center (0,0) ---------- */
const Couch = () => (
  <g>
    <rect x="-74" y="-62" width="148" height="30" rx="8" fill="#7f8a97" />
    <rect x="-74" y="-38" width="148" height="30" rx="6" fill="#97a2ae" />
    <rect x="-80" y="-48" width="18" height="40" rx="6" fill="#7f8a97" />
    <rect x="62" y="-48" width="18" height="40" rx="6" fill="#7f8a97" />
    <rect x="-70" y="-8" width="6" height="8" fill="#2a2a2a" /><rect x="64" y="-8" width="6" height="8" fill="#2a2a2a" />
  </g>
)
const Mattress = () => (
  <g>
    <rect x="-68" y="-20" width="136" height="20" rx="6" fill="#f1ece2" />
    {[-50, -30, -10, 10, 30, 50].map(x => <path key={x} d={`M${x} -16 l6 12`} stroke="#9fb3c8" strokeWidth="2" />)}
  </g>
)
const Fridge = () => (
  <g>
    <rect x="-27" y="-108" width="54" height="108" rx="5" fill="#e9eef2" stroke="#c4ccd3" strokeWidth="2" />
    <path d="M-27 -70h54" stroke="#c4ccd3" strokeWidth="2" />
    <rect x="16" y="-100" width="4" height="22" rx="2" fill="#9aa5ae" /><rect x="16" y="-62" width="4" height="30" rx="2" fill="#9aa5ae" />
  </g>
)
const Boxes = () => (
  <g>
    <rect x="-34" y="-36" width="40" height="36" fill="#c8955a" /><rect x="8" y="-30" width="30" height="30" fill="#b9844b" />
    <rect x="-24" y="-66" width="36" height="30" fill="#d6a56b" />
    <path d="M-34 -24h40M8 -20h30M-24 -56h36" stroke="#8a5f30" strokeWidth="2" />
  </g>
)
const Bags = () => (
  <g fill="#1d1d1f">
    <path d="M-40 0c-6-20 4-38 18-40l4-8 6 8c16 4 20 22 14 40z" />
    <path d="M2 0c-4-16 4-30 16-32l3-7 5 7c12 3 16 18 12 32z" fill="#2b2b2e" />
  </g>
)
const Tv = () => (
  <g>
    <rect x="-38" y="-52" width="76" height="46" rx="3" fill="#1b1d22" stroke="#444" strokeWidth="2" />
    <path d="M-30 -44l20 0" stroke="#3a4250" strokeWidth="3" />
    <rect x="-14" y="-6" width="28" height="6" fill="#333" />
  </g>
)
const Chair = () => (
  <g>
    <rect x="-24" y="-70" width="10" height="70" fill="#7a4b2a" /><rect x="14" y="-30" width="10" height="30" fill="#7a4b2a" />
    <rect x="-24" y="-36" width="48" height="10" fill="#8c5a34" />
    <rect x="-24" y="-70" width="10" height="36" fill="#8c5a34" />
  </g>
)
const Branches = () => (
  <g stroke="#6b4a2b" strokeWidth="5" strokeLinecap="round" fill="none">
    <path d="M-60 -6 L50 -20 M-20 -10 l-14 -20 M10 -14 l12 -22 M30 -17 l22 -6" />
    <g fill="#4f7a3a" stroke="none"><circle cx="-34" cy="-32" r="8" /><circle cx="22" cy="-38" r="9" /><circle cx="54" cy="-24" r="7" /></g>
  </g>
)

// start = position in the driveway pile; end = position in the trailer (before the rig moves)
const ITEMS = [
  { C: Bags,     s: [935, GROUND],      e: [78, FLOOR],  es: 0.8, r: -6 },
  { C: Couch,    s: [722, GROUND],      e: [158, FLOOR], es: 0.74, r: 0 },
  { C: Fridge,   s: [610, GROUND],      e: [252, FLOOR], es: 0.76, r: 4 },
  { C: Boxes,    s: [845, GROUND],      e: [298, FLOOR], es: 0.7, r: -3 },
  { C: Mattress, s: [722, GROUND - 62], e: [160, FLOOR - 72], es: 0.8, r: 3 },
  { C: Tv,       s: [845, GROUND - 66], e: [92, FLOOR - 80], es: 0.7, r: -5 },
  { C: Chair,    s: [785, GROUND + 6],  e: [272, FLOOR - 92], es: 0.66, r: 8 },
  { C: Branches, s: [935, GROUND - 40], e: [205, FLOOR - 100], es: 0.8, r: -4 },
]
const LOAD_START = 0.1, LOAD_END = 0.66, DRIVE_START = 0.72, DRIVE_END = 0.94
const SLOT = (LOAD_END - LOAD_START) / ITEMS.length

function Item({ it, i, progress, rigX }) {
  const t0 = LOAD_START + i * SLOT
  const k = useTransform(progress, [t0, t0 + SLOT * 1.6], [0, 1], { clamp: true })
  const ease = v => (v < 0.5 ? 2 * v * v : 1 - Math.pow(-2 * v + 2, 2) / 2)
  const x = useTransform([k, rigX], ([v, rx]) => lerp(it.s[0], it.e[0], ease(v)) + rx)
  const y = useTransform(k, v => { const e = ease(v); return lerp(it.s[1], it.e[1], e) - Math.sin(Math.PI * e) * 120 })
  const rotate = useTransform(k, v => { const e = ease(v); return lerp(0, it.r, e) + Math.sin(Math.PI * e) * (i % 2 ? 24 : -24) })
  const scale = useTransform(k, v => lerp(1.15, it.es, ease(v)))
  const { C } = it
  return <motion.g className="ts__item" style={{ x, y, rotate, scale, originX: 0.5, originY: 1 }}><C /></motion.g>
}

function Trailer() {
  return (
    <g>
      {/* trailer */}
      <rect x="30" y="226" width="300" height="74" rx="4" fill="#141414" />
      <path d="M30 276 L330 262 L330 300 L30 300Z" fill="#ff6a13" />
      <path d="M30 276 L330 262" stroke="#141414" strokeWidth="5" strokeDasharray="22 10" />
      <rect x="26" y="220" width="308" height="9" rx="2" fill="#7a5532" />
      <text x="180" y="258" textAnchor="middle" className="ts__wrap">MILLY MILES</text>
      <text x="180" y="293" textAnchor="middle" className="ts__wrap ts__wrap--sm">{business.phone}</text>
      <rect x="330" y="284" width="28" height="6" fill="#222" />
      <circle cx="150" cy="316" r="22" fill="#111" /><circle cx="150" cy="316" r="9" fill="#555" />
      <circle cx="205" cy="316" r="22" fill="#111" /><circle cx="205" cy="316" r="9" fill="#555" />
      {/* pickup */}
      <path d="M352 236h70l26 32h58a8 8 0 0 1 8 8v30H352z" fill="#151515" />
      <path d="M430 242h-8v26h46z" fill="#5d7183" opacity=".85" />
      <rect x="352" y="252" width="62" height="6" fill="#262626" />
      <rect x="506" y="284" width="10" height="10" fill="#ffd27a" />
      <circle cx="388" cy="314" r="22" fill="#111" /><circle cx="388" cy="314" r="9" fill="#777" />
      <circle cx="478" cy="314" r="22" fill="#111" /><circle cx="478" cy="314" r="9" fill="#777" />
    </g>
  )
}

const STEPS = [
  ['01', 'You call, text or book', 'Send a photo of the pile. Get a price before anything moves.'],
  ['02', 'We load every piece', 'Couches, fridges, bags, branches. The crew does all the lifting.'],
  ['03', 'Hauled off. Swept clean.', 'We drive it away for disposal, recycling or donation, and the driveway is yours again.'],
]

export default function TrailerScroll() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const rigX = useTransform(scrollYProgress, [DRIVE_START, DRIVE_END], [0, 1040], { clamp: true })
  const gauge = useTransform(scrollYProgress, [LOAD_START, LOAD_END + SLOT * 0.6], [0, 1], { clamp: true })
  const gaugeW = useTransform(gauge, v => `${v * 100}%`)
  const swept = useTransform(scrollYProgress, [DRIVE_END - 0.04, DRIVE_END + 0.02], [0, 1])
  const speed = useTransform(scrollYProgress, [DRIVE_START, DRIVE_START + 0.04, DRIVE_END - 0.04, DRIVE_END], [0, 1, 1, 0])
  const [step, setStep] = useState(0)
  const [pct, setPct] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', v => setStep(v < LOAD_START + 0.04 ? 0 : v < DRIVE_START ? 1 : 2))
  useMotionValueEvent(gauge, 'change', v => setPct(Math.round(v * 100)))

  return (
    <section ref={ref} className={`ts ${reduce ? 'ts--static' : ''}`} aria-labelledby="ts-title">
      <div className="ts__sticky">
        <div className="container ts__inner">
          <div className="ts__copy">
            <p className="eyebrow">How it works</p>
            <h2 id="ts-title" className="section__title">From pile to gone in three steps</h2>
            <ol className="ts__steps">
              {STEPS.map(([n, t, d], i) => (
                <li key={n} className={i === step ? 'is-on' : i < step ? 'is-done' : ''}>
                  <span className="ts__n">{n}</span>
                  <div><h3>{t}</h3><p>{d}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="ts__stage">
            <svg viewBox="0 100 1000 300" className="ts__svg" role="img" aria-label="Illustration: junk from a driveway is loaded into the Milly Miles dump trailer, which then drives away leaving the driveway clean">
              <defs>
                <linearGradient id="tsSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1f1f22" /><stop offset="1" stopColor="#2b2a2a" /></linearGradient>
              </defs>
              <rect y="100" width="1000" height="300" fill="url(#tsSky)" />
              {/* house */}
              <g opacity=".55">
                <path d="M600 180 L760 116 L920 180 V340 H600Z" fill="#363636" />
                <rect x="640" y="212" width="60" height="46" fill="#45403a" /><rect x="820" y="212" width="60" height="46" fill="#45403a" />
                <rect x="730" y="250" width="70" height="90" fill="#2c2c2c" />
              </g>
              <rect x="0" y={GROUND} width="1000" height="60" fill="#3b3b3d" />
              <path d={`M0 ${GROUND + 2}H1000`} stroke="#ff6a13" strokeWidth="3" strokeDasharray="40 30" opacity=".5" />
              {/* speed lines while driving */}
              <motion.g style={{ opacity: speed }} stroke="#ff6a13" strokeWidth="4" strokeLinecap="round">
                <path d="M0 230h60M10 260h90M0 290h50" />
              </motion.g>
              {ITEMS.map((it, i) => <Item key={i} it={it} i={i} progress={scrollYProgress} rigX={rigX} />)}
              <motion.g style={{ x: rigX }}><Trailer /></motion.g>
              <motion.g style={{ opacity: swept }}>
                <text x="770" y="390" textAnchor="middle" className="ts__done">DRIVEWAY CLEAR ✓</text>
              </motion.g>
              <text x="986" y="122" textAnchor="end" className="ts__label">ILLUSTRATION</text>
            </svg>
            <div className="ts__gauge" aria-hidden="true">
              <span>Trailer load</span>
              <div className="ts__bar"><motion.i style={{ width: gaugeW }} /></div>
              <b>{pct}%</b>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
