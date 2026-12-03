import { useEffect, useState } from 'react'
import Reveal, { revealAll, resetRevealAll } from './Reveal.jsx'

export default function PracticeTab({ unit }) {
  const [all, setAll] = useState(false)
  useEffect(() => () => resetRevealAll(), [])
  return (
    <div>
      <div className="toolbar">
        <p className="ar muted">
          Answer each exercise in your notebook first, then tap “Show answer” to check yourself.
        </p>
        <button
          className="btn"
          onClick={() => {
            revealAll(!all)
            setAll(!all)
          }}
        >
          {all ? 'Hide all answers' : 'Show all answers'}
        </button>
      </div>
      {unit.practice.map((set, i) => (
        <section key={i} className="card">
          <h3>
            {i + 1}. {set.title}
          </h3>
          {set.titleAr && <p className="ar muted">{set.titleAr}</p>}
          {set.box && (
            <div className="word-box">
              {set.box.map((b) => (
                <span key={b}>{b}</span>
              ))}
            </div>
          )}
          <ol className="qa">
            {set.items.map((it, j) => (
              <li key={j}>
                <p className="q">{it.q}</p>
                <Reveal>
                  <p className="a">{it.a}</p>
                  {it.why && <p className="ar small">{it.why}</p>}
                </Reveal>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}
