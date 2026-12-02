import { useEffect, useState } from 'react'
import Speak from './Speak.jsx'
import Reveal, { revealAll, resetRevealAll } from './Reveal.jsx'

const pair = (e) => (Array.isArray(e) ? { en: e[0], ar: e[1] } : e)

export default function GrammarBlock({ g, n, unitLabel }) {
  const [level, setLevel] = useState('easy')
  const [allOpen, setAllOpen] = useState(false)
  useEffect(() => () => resetRevealAll(), [])
  const more = (g.more || []).map(pair)
  const signals = (g.signals || []).map((s) => (Array.isArray(s) ? { w: s[0], ar: s[1] } : s))

  return (
    <section className="card grammar">
      <div className="grammar-head">
        <span className="g-num">{unitLabel || `Grammar ${n}`}</span>
        <h2>{g.title}</h2>
        <p className="ar big-ar">{g.titleAr}</p>
      </div>


      <nav className="g-toc ar">
        <a href="#" onClick={jump('explain')}>الشرح</a>
        <a href="#" onClick={jump('form')}>التكوين</a>
        <a href="#" onClick={jump('examples')}>الأمثلة</a>
        <a href="#" onClick={jump('steps')}>طريقة الحل</a>
        <a href="#" onClick={jump('mistakes')}>الأخطاء الشائعة</a>
        <a href="#" onClick={jump('drills')}>تدريبات متدرجة</a>
      </nav>

      <div data-anchor="explain" className="anchor" />
      {g.intro && (
        <div className="ar explain">
          {g.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}

      {signals.length > 0 && (
        <div className="signals">
          <h4>🔑 Key words · الكلمات الدالة (لو شفتها افتكر القاعدة دي)</h4>
          <div className="signal-list">
            {signals.map((s, i) => (
              <span key={i} className="signal">
                <b>{s.w}</b> <span className="ar small">{s.ar}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {g.uses && (
        <>
          <h4>📌 When do we use it? · متى نستخدمها؟</h4>
          <ol className="uses">
            {g.uses.map((u, i) => (
              <li key={i}>
                <p className="ar">{u.ar}</p>
                {u.en && (
                  <p className="en-ex">
                    {u.en} <Speak text={u.en} small />
                  </p>
                )}
              </li>
            ))}
          </ol>
        </>
      )}

      <div data-anchor="form" className="anchor" />
      {g.forms && g.forms.map((f, i) => <Table key={i} t={f} />)}

      <div data-anchor="examples" className="anchor" />
      {g.examples && (
        <>
          <h4>🗂️ Examples · أمثلة</h4>
          <ExampleList list={[...g.examples, ...more]} />
        </>
      )}

      {g.compare && <Table t={{ caption: `⚖️ ${g.compare.title}`, head: g.compare.head, rows: g.compare.rows }} />}

      {g.notes && (
        <div className="notes">
          <h4>📝 Important notes · ملاحظات مهمة</h4>
          <ul className="ar">
            {g.notes.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
      )}

      <div data-anchor="steps" className="anchor" />
      {g.steps && (
        <div className="steps-box">
          <h4>🪜 How to answer an exam question · خطوات حل أي سؤال</h4>
          <ol className="ar">
            {g.steps.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ol>
        </div>
      )}

      {g.tricks && (
        <div className="tricks">
          <h4>💡 Tricks · تريكات وحِيَل للحفظ</h4>
          <ul className="ar">
            {g.tricks.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
      )}

      {g.exam && (
        <div className="exam-tips">
          <h4>🎯 Exam tips · نصائح الامتحان</h4>
          <ul className="ar">
            {g.exam.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
      )}

      <div data-anchor="mistakes" className="anchor" />
      {g.mistakes && (
        <div className="mistakes">
          <h4>⚠️ Common mistakes · أخطاء شائعة</h4>
          {g.mistakes.map((m, i) => (
            <div key={i} className="mistake">
              <div className="wrong">✗ {m.wrong}</div>
              <div className="right">✓ {m.right}</div>
              <div className="ar small">{m.why}</div>
            </div>
          ))}
        </div>
      )}

      {g.check && (
        <div className="check">
          <h4>✅ Quick check · تأكد من فهمك</h4>
          <QA items={g.check} />
        </div>
      )}

      <div data-anchor="drills" className="anchor" />
      {g.drills && (
        <div className="drills">
          <h4>🏋️ Graded drills · تدريبات متدرجة بالحل</h4>
          <div className="toolbar">
            <div className="chips">
              {[
                ['easy', '🟢 Easy · سهل'],
                ['medium', '🟡 Medium · متوسط'],
                ['hard', '🔴 Exam level · مستوى الامتحان'],
              ].map(([k, label]) => (
                <button key={k} className={level === k ? 'chip on' : 'chip'} onClick={() => setLevel(k)}>
                  {label}
                </button>
              ))}
            </div>
            <button
              className="btn"
              onClick={() => {
                revealAll(!allOpen)
                setAllOpen(!allOpen)
              }}
            >
              {allOpen ? 'Hide answers' : 'Show answers'}
            </button>
          </div>
          <QA key={level} items={(g.drills[level] || []).map((d) => (Array.isArray(d) ? { q: d[0], a: d[1] } : d))} />
        </div>
      )}
    </section>
  )
}

function jump(id) {
  return (e) => {
    e.preventDefault()
    const el = e.currentTarget.closest('.grammar')?.querySelector(`[data-anchor="${id}"]`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}


function Table({ t }) {
  return (
    <div className="form-box">
      {t.caption && <h4>🧱 {t.caption}</h4>}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {t.head.map((h, j) => (
                <th key={j}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r, j) => (
              <tr key={j}>
                {r.map((c, k) => (
                  <td key={k} dir="auto">
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function ExampleList({ list }) {
  return (
    <ul className="examples">
      {list.map((e, i) => (
        <li key={i}>
          <div className="ex-line">
            <span dangerouslySetInnerHTML={{ __html: mark(e.en) }} />
            <Speak text={e.en.replace(/\*/g, '')} small />
          </div>
          <div className="ar small">{e.ar}</div>
        </li>
      ))}
    </ul>
  )
}

function QA({ items }) {
  return (
    <ol className="qa">
      {items.map((c, i) => (
        <li key={i}>
          <p className="q" dangerouslySetInnerHTML={{ __html: mark(c.q) }} />
          <Reveal>
            <p className="a">{c.a}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}

// *word* → highlighted / underlined
function mark(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/\*(.+?)\*/g, '<mark>$1</mark>')
}
