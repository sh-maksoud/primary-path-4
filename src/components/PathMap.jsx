import { useEffect, useState } from 'react'
import { units } from '../data/index.js'
import { getBest, starsFor, getLastPlace } from './progress.js'

// The "learning path": the units are stops on a winding road, like a board game.
function useNarrow() {
  const q = '(max-width: 700px)'
  const [n, setN] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const on = () => setN(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return n
}

function layout(narrow) {
  if (narrow) {
    // vertical zig-zag
    const W = 400
    const pts = units.map((u, i) => ({ x: i % 2 ? 290 : 110, y: 80 + i * 150 }))
    return { W, H: 80 + (units.length - 1) * 150 + 110, pts, vertical: true }
  }
  // two rows: term 1 (left → right), term 2 (right → left)
  const W = 1000
  const row1 = [120, 345, 570, 795].map((x) => ({ x, y: 120 }))
  const row2 = [880, 680, 480, 280, 80].map((x) => ({ x, y: 400 }))
  return { W, H: 520, pts: [...row1, ...row2], vertical: false }
}

function pathD(pts, vertical) {
  let d = `M ${pts[0].x} ${pts[0].y}`
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1]
    const b = pts[i]
    if (vertical) {
      const my = (a.y + b.y) / 2
      d += ` C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${b.y}`
    } else if (a.y !== b.y) {
      // U-turn on the right side between the two terms
      d += ` C ${a.x + 230} ${a.y}, ${b.x + 150} ${b.y}, ${b.x} ${b.y}`
    } else {
      const mx = (a.x + b.x) / 2
      d += ` C ${mx} ${a.y - 40}, ${mx} ${b.y + 40}, ${b.x} ${b.y}`
    }
  }
  return d
}

export default function PathMap() {
  const narrow = useNarrow()
  const { W, H, pts, vertical } = layout(narrow)
  const d = pathD(pts, vertical)
  const last = getLastPlace()
  const here = last && (last.hash.match(/#\/unit\/(\d+)/) || [])[1]

  return (
    <section className="pathmap" aria-label="Units">
      <div className="pm-board" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg className="pm-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
          <path className="pm-road" d={d} />
          <path className="pm-dash" d={d} pathLength="1" />
        </svg>

        {!vertical && (
          <>
            <span className="pm-term t1 ar keep" style={{ left: '2%', top: `${((120 - 95) / H) * 100}%` }}>الترم الأول</span>
            <span className="pm-term t2 ar keep" style={{ left: '2%', top: '50%' }}>الترم الثاني ↓</span>
          </>
        )}

        {units.map((u, i) => {
          const p = pts[i]
          const best = getBest(`unit-${u.id}`)
          const st = starsFor(best)
          const isHere = String(u.id) === here
          return (
            <a
              key={u.id}
              href={`#/unit/${u.id}`}
              className={`pm-stop ${isHere ? 'here' : ''} ${p.x > W / 2 ? 'right' : 'left'}`}
              style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%`, '--c': u.color, '--i': i }}
            >
              {isHere && <span className="pm-pin ar keep">📍 كمّل هنا</span>}
              <span className="pm-dot">
                <span className="pm-emoji">{u.emoji}</span>
                <span className="pm-num">{u.id}</span>
              </span>
              <span className="pm-label">
                <b>Unit {u.id}</b>
                <small>{u.title}</small>
                <span className="pm-stars" aria-label={`${st} stars`}>
                  {[1, 2, 3].map((n) => (
                    <i key={n} className={n <= st ? 'on' : ''}>★</i>
                  ))}
                </span>
              </span>
            </a>
          )
        })}
        <span className="pm-flag" style={{ left: `${(pts[pts.length - 1].x / W) * 100}%`, top: `${(pts[pts.length - 1].y / H) * 100}%` }} aria-hidden="true">
          🏁
        </span>
      </div>
    </section>
  )
}
