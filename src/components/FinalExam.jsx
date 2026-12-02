import { useEffect, useMemo, useState } from 'react'
import { units } from '../data/index.js'
import { useBooks } from '../books.js'
import { saveBest, getBest, starsFor } from './progress.js'
import Confetti from './Confetti.jsx'

const SOURCES = [
  { id: 'site', label: '🏆 أسئلة الموقع', en: 'Site quiz' },
  { id: 'sheet', label: '📄 الشيت', en: 'School Sheet', book: true },
  { id: 'elite', label: '⭐ إيليت', en: 'Elite', book: true },
  { id: 'diamond', label: '💎 دايموند', en: 'Diamond', book: true },
]

function shuffle(a) {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

function buildPool(unitIds, srcIds, books) {
  const pool = []
  unitIds.forEach((uid) => {
    const u = units.find((x) => x.id === uid)
    if (srcIds.includes('site') && u)
      u.quiz.forEach((q) => pool.push({ ...q, unit: uid, src: 'Site quiz' }))
    SOURCES.filter((s) => s.book && srcIds.includes(s.id)).forEach((s) => {
      ;(((books || {})[s.id] || {})[uid] || []).forEach((sec) => {
        if (sec.t !== 'mcq') return
        sec.items.forEach(([q, options, answer]) => {
          if (!Array.isArray(options) || options.length < 2 || q.length > 260) return
          pool.push({ q, options, answer, hint: sec.title, unit: uid, src: s.en })
        })
      })
    })
  })
  return pool
}

const LS = 'pp4-final-history'
const readHist = () => {
  try {
    return JSON.parse(localStorage.getItem(LS) || '[]')
  } catch {
    return []
  }
}

export default function FinalExam() {
  const [picked, setPicked] = useState(units.map((u) => u.id))
  const [srcs, setSrcs] = useState(SOURCES.map((s) => s.id))
  const [count, setCount] = useState(20)
  const [mode, setMode] = useState('learn') // learn = instant feedback · exam = results at the end
  const [timer, setTimer] = useState(false)
  const [run, setRun] = useState(null)
  const [hist, setHist] = useState(readHist)

  const books = useBooks(['sheet', 'elite', 'diamond'])
  const pool = useMemo(() => buildPool(picked, srcs, books), [picked, srcs, books])
  const toggleIn = (list, set, v) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v])

  const start = (qs) => {
    const questions = qs || shuffle(pool).slice(0, count).map((q) => {
      // shuffle the options too, keep track of the right one
      const order = shuffle(q.options.map((_, i) => i))
      return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) }
    })
    setRun({ questions, id: Date.now() })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const finish = (pct, total) => {
    const h = [{ pct, total, date: new Date().toLocaleDateString('en-GB') }, ...readHist()].slice(0, 8)
    try {
      localStorage.setItem(LS, JSON.stringify(h))
    } catch {
      /* ignore */
    }
    setHist(h)
    saveBest('final', pct)
  }

  if (run) {
    return (
      <Runner
        key={run.id}
        questions={run.questions}
        mode={mode}
        timer={timer}
        onFinish={finish}
        onRetry={(qs) => start(qs)}
        onNew={() => start()}
        onExit={() => setRun(null)}
      />
    )
  }

  const best = getBest('final')
  return (
    <div className="page-in">
      <section className="hero small-hero hero-flex">
        <div>
          <h1>🏆 Final Test · الاختبار الشامل</h1>
          <p className="ar">اختار الوحدات والمصادر وعدد الأسئلة، وابدأ — الأسئلة من الموقع ومن الشيت ودايموند وإيليت</p>
        </div>
        <div className="exam-stats">
          <div><b>{pool.length}</b><span>سؤال متاح</span></div>
          <div><b>{best === null ? '—' : best + '%'}</b><span>أفضل نتيجة</span></div>
          <div><b>{hist.length}</b><span>محاولات</span></div>
        </div>
      </section>

      <div className="exam-setup">
        <div className="card setup-card">
          <h3>1️⃣ Units · الوحدات</h3>
          <div className="chips">
            {units.map((u) => (
              <button
                key={u.id}
                className={picked.includes(u.id) ? 'chip on' : 'chip'}
                style={{ '--c': u.color }}
                onClick={() => toggleIn(picked, setPicked, u.id)}
              >
                {u.emoji} Unit {u.id}
              </button>
            ))}
          </div>
          <div className="row-btns">
            <button className="btn sm" onClick={() => setPicked(units.map((u) => u.id))}>الكل</button>
            <button className="btn sm" onClick={() => setPicked([1, 2, 3, 4])}>الترم الأول (1–4)</button>
            <button className="btn sm" onClick={() => setPicked([5, 6, 7, 8, 9])}>الترم الثاني (5–9)</button>
            <button className="btn sm" onClick={() => setPicked([])}>إلغاء</button>
          </div>
        </div>

        <div className="card setup-card">
          <h3>2️⃣ Sources · مصادر الأسئلة</h3>
          <div className="chips">
            {SOURCES.map((s) => (
              <button key={s.id} className={srcs.includes(s.id) ? 'chip on' : 'chip'} onClick={() => toggleIn(srcs, setSrcs, s.id)}>
                {s.label}
              </button>
            ))}
          </div>
          <p className="muted small ar">الشيت وإيليت للوحدات 1–4، ودايموند للوحدات 1–5</p>
        </div>

        <div className="card setup-card">
          <h3>3️⃣ Settings · الإعدادات</h3>
          <div className="set-row">
            <span className="ar">عدد الأسئلة:</span>
            <div className="chips">
              {[10, 20, 30, 50].map((n) => (
                <button key={n} className={count === n ? 'chip on' : 'chip'} onClick={() => setCount(n)}>{n}</button>
              ))}
            </div>
          </div>
          <div className="set-row">
            <span className="ar">طريقة الحل:</span>
            <div className="chips">
              <button className={mode === 'learn' ? 'chip on' : 'chip'} onClick={() => setMode('learn')}>📖 تعلّم (التصحيح فورًا)</button>
              <button className={mode === 'exam' ? 'chip on' : 'chip'} onClick={() => setMode('exam')}>📝 امتحان (النتيجة في الآخر)</button>
            </div>
          </div>
          <div className="set-row">
            <span className="ar">مؤقت:</span>
            <div className="chips">
              <button className={!timer ? 'chip on' : 'chip'} onClick={() => setTimer(false)}>بدون</button>
              <button className={timer ? 'chip on' : 'chip'} onClick={() => setTimer(true)}>⏱️ دقيقة لكل سؤال</button>
            </div>
          </div>
        </div>
      </div>

      <div className="start-wrap">
        <button className="btn primary big pulse" disabled={pool.length < 1} onClick={() => start()}>
          ▶ ابدأ الاختبار ({Math.min(count, pool.length)} سؤال)
        </button>
      </div>

      {hist.length > 0 && (
        <div className="card">
          <h3>📈 آخر محاولاتك</h3>
          <div className="hist">
            {hist.map((h, i) => (
              <div key={i} className="hist-bar" title={`${h.pct}% · ${h.date}`}>
                <div className="hist-fill" style={{ height: Math.max(6, h.pct) + '%', '--d': i * 60 + 'ms' }} />
                <small>{h.pct}%</small>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function Runner({ questions, mode, timer, onFinish, onRetry, onNew, onExit }) {
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState({})
  const [done, setDone] = useState(false)
  const [left, setLeft] = useState(questions.length * 60)
  const q = questions[i]
  const chosen = answers[i]
  const showFb = mode === 'learn' && chosen !== undefined

  useEffect(() => {
    if (!timer || done) return
    const t = setInterval(() => setLeft((s) => s - 1), 1000)
    return () => clearInterval(t)
  }, [timer, done])

  const correct = questions.filter((x, k) => answers[k] === x.answer).length
  const pct = Math.round((correct / questions.length) * 100)

  const end = () => {
    setDone(true)
    onFinish(pct, questions.length)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  useEffect(() => {
    if (timer && left <= 0 && !done) end()
  }, [left]) // eslint-disable-line react-hooks/exhaustive-deps

  if (done) {
    const wrong = questions.filter((x, k) => answers[k] !== x.answer)
    const stars = starsFor(pct)
    return (
      <div className="page-in">
        {pct >= 80 && <Confetti />}
        <div className="card result big-result">
          <div className="stars">{[1, 2, 3].map((n) => <span key={n} className={n <= stars ? 'st on' : 'st'} style={{ '--d': n * 200 + 'ms' }}>★</span>)}</div>
          <h2>{correct} / {questions.length} · {pct}%</h2>
          <div className="pbar"><div style={{ width: pct + '%' }} /></div>
          <p className="ar">
            {pct >= 90 ? 'ممتاز! أنت جاهز للامتحان 🌟' : pct >= 70 ? 'جيد جدًا! راجع الأسئلة الغلط تحت 👇' : 'ولا يهمك! راجع الأخطاء وحاول تاني 💪'}
          </p>
          <div className="row-btns center">
            {wrong.length > 0 && <button className="btn primary" onClick={() => onRetry(wrong)}>🔁 أعد الأسئلة الغلط ({wrong.length})</button>}
            <button className="btn" onClick={onNew}>🎲 اختبار جديد</button>
            <button className="btn" onClick={onExit}>⚙️ الإعدادات</button>
          </div>
        </div>
        <h3 className="ar">مراجعة الإجابات</h3>
        {questions.map((x, k) => {
          const ok = answers[k] === x.answer
          return (
            <div key={k} className={`card review ${ok ? 'ok' : 'no'}`}>
              <p className="q"><span className="qn">{k + 1}</span> {x.q}</p>
              {!ok && answers[k] !== undefined && <p className="wrong">✗ {x.options[answers[k]]}</p>}
              {answers[k] === undefined && <p className="muted ar">لم تُجب</p>}
              <p className="right">✓ {x.options[x.answer]}</p>
              {x.why && <p className="ar small">{x.why}</p>}
              <small className="muted">Unit {x.unit} · {x.src}</small>
            </div>
          )
        })}
      </div>
    )
  }

  const mm = String(Math.floor(Math.max(0, left) / 60)).padStart(2, '0')
  const ss = String(Math.max(0, left) % 60).padStart(2, '0')
  const answeredCount = Object.keys(answers).length

  return (
    <div className="page-in runner">
      <div className="run-top card">
        <button className="btn sm" onClick={onExit}>✕ خروج</button>
        <div className="run-prog">
          <div className="pbar"><div style={{ width: ((i + 1) / questions.length) * 100 + '%' }} /></div>
          <small>Question {i + 1} / {questions.length}</small>
        </div>
        {timer && <div className={`timer ${left < 60 ? 'low' : ''}`}>⏱️ {mm}:{ss}</div>}
      </div>

      <div className="card quiz-q run-q" key={i}>
        <small className="muted">Unit {q.unit} · {q.src}{q.hint ? ' — ' + q.hint : ''}</small>
        <p className="q big-q">{q.q}</p>
        <div className="opts">
          {q.options.map((o, j) => {
            let cls = 'opt'
            if (showFb && j === q.answer) cls += ' right'
            else if (showFb && j === chosen) cls += ' wrong'
            else if (!showFb && j === chosen) cls += ' sel'
            return (
              <button key={j} className={cls} disabled={showFb} onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}>
                <span className="opt-l">{String.fromCharCode(65 + j)}</span> {o}
              </button>
            )
          })}
        </div>
        {showFb && (
          <p className={`feedback pop-in ${chosen === q.answer ? 'ok' : 'no'}`}>
            {chosen === q.answer ? '✓ Correct! برافو 🎉' : `✗ The answer is: ${q.options[q.answer]}`}
            {q.why && <span className="ar">{q.why}</span>}
          </p>
        )}
      </div>

      <div className="run-nav">
        <button className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>◀ السابق</button>
        {i < questions.length - 1 ? (
          <button className="btn primary" onClick={() => setI(i + 1)}>التالي ▶</button>
        ) : (
          <button className="btn primary" onClick={end}>✅ إنهاء وعرض النتيجة ({answeredCount}/{questions.length})</button>
        )}
      </div>
      <div className="dots">
        {questions.map((x, k) => (
          <button
            key={k}
            className={`dot ${k === i ? 'cur' : ''} ${answers[k] !== undefined ? (mode === 'learn' ? (answers[k] === x.answer ? 'ok' : 'no') : 'done') : ''}`}
            onClick={() => setI(k)}
          >
            {k + 1}
          </button>
        ))}
      </div>
    </div>
  )
}
