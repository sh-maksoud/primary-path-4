import { useState } from 'react'
import { getLearned, addLearned } from './progress.js'
import Speak from './Speak.jsx'
import SaveStar from './SaveStar.jsx'

// "My saved words": the words a student starred (☆) to review later.
export default function MyWords() {
  const [list, setList] = useState(getLearned())
  const [mode, setMode] = useState('list') // list | test
  const [open, setOpen] = useState({})
  const [k, setK] = useState(0)
  const [flip, setFlip] = useState(false)

  const remove = (w) => {
    addLearned(w) // toggles off
    setList(getLearned())
  }

  return (
    <div>
      <section className="page-head">
        <h1>⭐ Saved words</h1>
        <p className="ar keep">
          Your own list: save any hard word with the star ☆ and review it here until you know it.
        </p>
      </section>

      <div className="howto card">
        <div className="howto-step">
          <span className="howto-ic">👆</span>
          <span>Tap any English word on the site, then tap “☆ Save word”.</span>
        </div>
        <div className="howto-step">
          <span className="howto-ic">☆</span>
          <span>Or tap the star next to any word in Vocabulary.</span>
        </div>
        <div className="howto-step">
          <span className="howto-ic">🧠</span>
          <span>Come back here to test yourself. When you know a word, remove its star ★.</span>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="card center empty">
          <div className="empty-ic">☆</div>
          <p>No saved words yet. Start with the Unit 1 words and save the ones you find hard.</p>
          <a className="btn primary" href="#/unit/1/vocab">Open Unit 1 words</a>
        </div>
      ) : (
        <>
          <div className="toolbar">
            <span><b>{list.length}</b> saved {list.length === 1 ? 'word' : 'words'}</span>
            <div className="chips">
              <button className={mode === 'list' ? 'chip on' : 'chip'} onClick={() => setMode('list')}>📋 List</button>
              <button className={mode === 'hide' ? 'chip on' : 'chip'} onClick={() => { setMode('hide'); setOpen({}) }}>🙈 Hide meanings</button>
              <button className={mode === 'cards' ? 'chip on' : 'chip'} onClick={() => { setMode('cards'); setK(0); setFlip(false) }}>🃏 Cards</button>
            </div>
          </div>

          {mode === 'cards' ? (
            <div className="flash-wrap">
              <div className="flash" onClick={() => setFlip(!flip)}>
                {!flip ? (
                  <div className="flash-face">
                    <div className="flash-word">{list[k % list.length].w}</div>
                    <Speak text={list[k % list.length].w} />
                    <small className="muted">Tap the card to see the meaning</small>
                  </div>
                ) : (
                  <div className="flash-face">
                    <div className="flash-ar ar keep">{list[k % list.length].ar}</div>
                  </div>
                )}
              </div>
              <div className="flash-nav">
                <button className="btn" onClick={() => { setK((k - 1 + list.length) % list.length); setFlip(false) }}>◀</button>
                <span>{(k % list.length) + 1} / {list.length}</span>
                <button className="btn" onClick={() => { setK((k + 1) % list.length); setFlip(false) }}>▶</button>
              </div>
            </div>
          ) : (
            <div className="vocab-grid">
              {list.map((w) => (
                <div key={w.w} className="vocab my-word">
                  <div className="vocab-top">
                    <span className="word" onClick={() => setOpen({ ...open, [w.w]: !open[w.w] })}>{w.w}</span>
                    <span className="row-btns">
                      <Speak text={w.w} small />
                      <SaveStar w={w.w} ar={w.ar} />
                    </span>
                  </div>
                  <div
                    className={`vocab-ar ar keep ${mode === 'hide' && !open[w.w] ? 'blur' : ''}`}
                    onClick={() => setOpen({ ...open, [w.w]: !open[w.w] })}
                  >
                    {w.ar}
                  </div>
                  <div className="row-btns">
                    {w.unit && <a className="pill" href={`#/unit/${w.unit}/vocab`}>Unit {w.unit}</a>}
                    <button className="link-btn" onClick={() => remove(w)}>I know it ✓ Remove</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
