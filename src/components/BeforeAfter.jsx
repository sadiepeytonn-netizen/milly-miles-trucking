import { useState } from 'react'

// Drag-to-compare before/after. Works with keyboard (range input) and touch.
export default function BeforeAfter({ before, after, caption }) {
  const [pos, setPos] = useState(50)
  return (
    <figure className="ba">
      <div className="ba__frame" style={{ '--pos': `${pos}%` }}>
        <img src={after.id} alt={after.alt} width={after.w} height={after.h} loading="lazy" />
        <div className="ba__before"><img src={before.id} alt={before.alt} width={before.w} height={before.h} loading="lazy" /></div>
        <span className="ba__tag ba__tag--l">Before</span>
        <span className="ba__tag ba__tag--r">After</span>
        <span className="ba__handle" aria-hidden="true"><i /></span>
        <input type="range" min="0" max="100" value={pos} onChange={e => setPos(+e.target.value)} aria-label="Drag to compare before and after" />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
