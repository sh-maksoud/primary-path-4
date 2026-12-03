import { units } from '../data/index.js'
import { getBest, starsFor } from './progress.js'

// All 9 units as cards: pick one to open it.
export default function UnitsIndex() {
  return (
    <div>
      <section className="page-head">
        <h1>📚 Units</h1>
        <p className="muted">Pick a unit to open its books, lessons and practice.</p>
      </section>
      <div className="units-grid">
        {units.map((u) => {
          const st = starsFor(getBest(`unit-${u.id}`))
          return (
            <a key={u.id} className="unit-card uc" href={`#/unit/${u.id}`} style={{ '--c': u.color }}>
              <span className="uc-emoji" aria-hidden="true">{u.emoji}</span>
              <span className="uc-text">
                <small>Unit {u.id} · Term {u.id <= 4 ? 1 : 2}</small>
                <b>{u.title}</b>
              </span>
              <span className="uc-stars" aria-label={`${st} of 3 stars`}>
                {[0, 1, 2].map((i) => (i < st ? '★' : '☆')).join('')}
              </span>
            </a>
          )
        })}
      </div>
    </div>
  )
}
