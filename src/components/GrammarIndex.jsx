import { useEffect, useRef, useState } from 'react'
import { units } from '../data/index.js'
import GrammarBlock from './GrammarBlock.jsx'

export default function GrammarIndex() {
  const all = units.flatMap((u) => u.grammar.map((g, i) => ({ g, u, i })))
  const [sel, setSel] = useState(null)
  const blockRef = useRef(null)
  const topRef = useRef(null)

  // jump straight to the explanation as soon as a rule is chosen
  useEffect(() => {
    if (sel !== null && blockRef.current) {
      blockRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [sel])

  const goTo = (k) => {
    if (k < 0 || k >= all.length) return
    setSel(k)
  }

  return (
    <div>
      <section className="hero small-hero" ref={topRef}>
        <h1>🧩 All Grammar · كل قواعد المنهج</h1>
        <p className="ar">اختر القاعدة لتقرأ شرحها بالتفصيل مع الأمثلة والتريكات والأخطاء الشائعة</p>
      </section>
      <div className="g-index">
        {all.map(({ g, u }, k) => (
          <button key={k} className={`g-item ${sel === k ? 'on' : ''}`} style={{ '--c': u.color }} onClick={() => goTo(k)}>
            <span className="pill">Unit {u.id}</span>
            <strong>{g.title}</strong>
            <span className="ar small">{g.titleAr}</span>
          </button>
        ))}
      </div>
      {sel !== null && (
        <div ref={blockRef} className="g-selected" style={{ '--c': all[sel].u.color }}>
          <div className="g-nav">
            <button className="btn" onClick={() => topRef.current?.scrollIntoView({ behavior: 'smooth' })}>
              ↑ All rules · كل القواعد
            </button>
            <div className="g-nav-arrows">
              <button className="btn" disabled={sel === 0} onClick={() => goTo(sel - 1)}>
                ← Previous
              </button>
              <button className="btn" disabled={sel === all.length - 1} onClick={() => goTo(sel + 1)}>
                Next →
              </button>
            </div>
          </div>
          <GrammarBlock
            key={sel}
            g={all[sel].g}
            n={all[sel].i + 1}
            unitLabel={`Unit ${all[sel].u.id} · Grammar ${all[sel].i + 1}`}
          />
        </div>
      )}
    </div>
  )
}
