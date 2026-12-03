import { useState } from 'react'
import Speak from './Speak.jsx'
import SaveStar from './SaveStar.jsx'

export default function VocabTab({ unit }) {
  const [group, setGroup] = useState('all')
  const [mode, setMode] = useState('list')
  const groups = unit.vocab
  const shown = group === 'all' ? groups : groups.filter((g) => g.group === group)

  return (
    <div>
      <div className="toolbar">
        <div className="chips">
          <button className={group === 'all' ? 'chip on' : 'chip'} onClick={() => setGroup('all')}>All</button>
          {groups.map((g) => (
            <button key={g.group} className={group === g.group ? 'chip on' : 'chip'} onClick={() => setGroup(g.group)}>
              {g.group}
            </button>
          ))}
        </div>
        <div className="chips">
          <button className={mode === 'list' ? 'chip on' : 'chip'} onClick={() => setMode('list')}>📋 List</button>
          <button className={mode === 'cards' ? 'chip on' : 'chip'} onClick={() => setMode('cards')}>🃏 Flashcards</button>
        </div>
      </div>

      {mode === 'cards' ? (
        <Flashcards words={shown.flatMap((g) => g.words)} />
      ) : (
        shown.map((g) => (
          <section key={g.group} className="card">
            <h3 className="group-title">
              {g.group} {g.note && <span className="ar muted small">({g.note})</span>}
            </h3>
            <div className="vocab-grid">
              {g.words.map((w) => (
                <div key={w.w} className="vocab">
                  <div className="vocab-top">
                    <div>
                      <span className="word">{w.w}</span>
                      {w.pos && <span className="pos">{w.pos}</span>}
                    </div>
                    <span className="row-btns">
                      <Speak text={w.w} small />
                      <SaveStar w={w.w} ar={w.ar} unit={unit.id} />
                    </span>
                  </div>
                  <div className="ar vocab-ar">{w.ar}</div>
                  {w.def && <div className="def">{w.def}</div>}
                  {w.ex && (
                    <div className="ex">
                      <span>“{w.ex}”</span>
                      <Speak text={w.ex} small />
                    </div>
                  )}
                  {w.exAr && <div className="ar ex-ar">{w.exAr}</div>}
                </div>
              ))}
            </div>
          </section>
        ))
      )}

      {unit.tips && unit.tips.length > 0 && (
        <section className="card tip-card">
          <h3>💡 Vocabulary tricks</h3>
          <p className="muted small">Quick tips to remember the words and tell similar words apart.</p>
          <ul className="ar keep">
            {unit.tips.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

function Flashcards({ words }) {
  const [i, setI] = useState(0)
  const [flip, setFlip] = useState(false)
  if (!words.length) return null
  const w = words[i % words.length]
  const move = (d) => {
    setFlip(false)
    setI((x) => (x + d + words.length) % words.length)
  }
  return (
    <div className="flash-wrap">
      <div className={`flash ${flip ? 'flipped' : ''}`} onClick={() => setFlip((f) => !f)}>
        {!flip ? (
          <div className="flash-face">
            <div className="flash-word">{w.w}</div>
            <Speak text={w.w} />
            <p className="muted small">Tap to see the meaning</p>
          </div>
        ) : (
          <div className="flash-face">
            <div className="ar flash-ar">{w.ar}</div>
            <div className="def">{w.def}</div>
            {w.ex && <div className="ex">“{w.ex}”</div>}
          </div>
        )}
      </div>
      <div className="flash-nav">
        <button className="btn" onClick={() => move(-1)}>← Prev</button>
        <span>
          {(i % words.length) + 1} / {words.length}
        </span>
        <button className="btn" onClick={() => move(1)}>Next →</button>
      </div>
    </div>
  )
}
