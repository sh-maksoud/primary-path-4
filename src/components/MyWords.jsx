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
        <h1>⭐ Saved words · <span className="ar keep">كلماتي المحفوظة</span></h1>
        <p className="ar keep">
          دي صفحتك الخاصة: أي كلمة صعبة عليك احفظها هنا بالنجمة ☆ عشان تراجعها بعدين لحد ما تحفظها.
        </p>
      </section>

      <div className="howto card">
        <div className="howto-step">
          <span className="howto-ic">👆</span>
          <span className="ar keep">اضغط على أي كلمة إنجليزية في الموقع ← تظهر ترجمتها ← اضغط «☆ احفظ في كلماتي»</span>
        </div>
        <div className="howto-step">
          <span className="howto-ic">☆</span>
          <span className="ar keep">أو اضغط النجمة جنب أي كلمة في تبويب Vocabulary</span>
        </div>
        <div className="howto-step">
          <span className="howto-ic">🧠</span>
          <span className="ar keep">ارجع هنا واختبر نفسك. لما تحفظ الكلمة شيل النجمة ★</span>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="card center empty">
          <div className="empty-ic">☆</div>
          <p className="ar keep">لسه مفيش كلمات محفوظة. ابدأ من كلمات الوحدة الأولى واحفظ الكلمات اللي صعبة عليك.</p>
          <a className="btn primary" href="#/unit/1/vocab">افتح كلمات Unit 1</a>
        </div>
      ) : (
        <>
          <div className="toolbar">
            <span className="ar keep"><b>{list.length}</b> كلمة محفوظة</span>
            <div className="chips">
              <button className={mode === 'list' ? 'chip on' : 'chip'} onClick={() => setMode('list')}>📋 القائمة</button>
              <button className={mode === 'hide' ? 'chip on' : 'chip'} onClick={() => { setMode('hide'); setOpen({}) }}>🙈 أخفِ المعاني</button>
              <button className={mode === 'cards' ? 'chip on' : 'chip'} onClick={() => { setMode('cards'); setK(0); setFlip(false) }}>🃏 بطاقات</button>
            </div>
          </div>

          {mode === 'cards' ? (
            <div className="flash-wrap">
              <div className="flash" onClick={() => setFlip(!flip)}>
                {!flip ? (
                  <div className="flash-face">
                    <div className="flash-word">{list[k % list.length].w}</div>
                    <Speak text={list[k % list.length].w} />
                    <small className="muted ar keep">اضغط على البطاقة عشان تشوف المعنى</small>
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
                    <button className="link-btn ar keep" onClick={() => remove(w)}>حفظتها ✓ شيلها</button>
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
