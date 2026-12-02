import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Reveal, { revealAll, resetRevealAll } from './Reveal.jsx'
import Speak from './Speak.jsx'
import GrammarBlock from './GrammarBlock.jsx'
import { bookPages } from '../data/bookPages.js'
import { lessonHelp, EXTRA } from '../lessonHelp.js'
import { explainMcq } from '../explain.js'

const L = (i) => String.fromCharCode(97 + i)
const PAGE_WORD = { sheet: 'صفحة', diamond: 'صفحة', elite: 'صفحة' }

// split the flat section list into lessons (by heading)
export function toLessons(sections, pages) {
  const lessons = []
  sections.forEach((s, i) => {
    if (s.h || !lessons.length) lessons.push({ title: s.h || 'Exercises', items: [], pages: [] })
    if (s.h) return
    const cur = lessons[lessons.length - 1]
    cur.items.push({ s, pg: pages ? pages[i] : null })
    if (pages && pages[i]) cur.pages.push(pages[i])
  })
  lessons.forEach((l) => {
    const p = [...l.pages].sort((a, b) => a - b)
    l.from = p[0] || null
    l.to = p[p.length - 1] || null
  })
  return lessons.filter((l) => l.items.length)
}

// what kind of lesson is it? (used to group the lesson list)
const KINDS = [
  { id: 'grammar', short: '📘 القواعد', ar: '📘 القواعد (Grammar)', re: /grammar|conditional|pronoun|comparative|superlative|perfect|used to|adjectives? (with|ending)|also, too|irregular/i },
  { id: 'vocab', short: '🔤 الكلمات', ar: '🔤 الكلمات (Vocabulary)', re: /key words|vocabulary|pop quiz/i },
  { id: 'spelling', short: '🗣️ النطق والإملاء', ar: '🗣️ النطق والإملاء (Spelling)', re: /spelling/i },
  { id: 'reading', short: '📖 القراءة', ar: '📖 القراءة (Reading)', re: /read/i },
  { id: 'writing', short: '✍️ الكتابة', ar: '✍️ الكتابة (Writing)', re: /writ/i },
  { id: 'tests', short: '📝 تمارين عامة واختبارات', ar: '📝 تمارين عامة واختبارات', re: /test|model|general|exercises/i },
]
export const kindOf = (title) => (KINDS.find((k) => k.re.test(title)) || KINDS[KINDS.length - 1]).id

const range = (l) => (l.from ? (l.to && l.to !== l.from ? `${l.from}–${l.to}` : `${l.from}`) : null)

export default function BookTab({ book, unit, sections, title, titleAr, focus }) {
  const pages = bookPages[book] && bookPages[book][unit.id]
  const lessons = useMemo(() => toLessons(sections, pages), [sections, pages])
  const storeKey = `pp4-open-${book}-${unit.id}`
  const [open, setOpen] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(storeKey) || '[]')
    } catch {
      return []
    }
  })
  const [all, setAll] = useState(false)
  useEffect(() => () => resetRevealAll(), [])
  const [pg, setPg] = useState('')
  const [msg, setMsg] = useState('')
  const refs = useRef({})

  useEffect(() => {
    try {
      sessionStorage.setItem(storeKey, JSON.stringify(open))
    } catch {
      /* ignore */
    }
  }, [open, storeKey])

  const openLesson = (i, scroll = true) => {
    setOpen((o) => (o.includes(i) ? o : [...o, i]))
    if (scroll) setTimeout(() => refs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
  }

  // jump from a link like #/unit/1/elite/L3 or …/p45
  useEffect(() => {
    if (!focus) return
    const m = String(focus).match(/^([LP])(\d+)$/i)
    if (!m) return
    const n = Number(m[2])
    const i = m[1].toUpperCase() === 'L' ? n : lessons.findIndex((l) => l.from && n >= l.from - 1 && n <= (l.to || l.from) + 1)
    if (i >= 0 && i < lessons.length) setTimeout(() => openLesson(i), 150)
  }, [focus]) // eslint-disable-line react-hooks/exhaustive-deps

  const findPage = (e) => {
    e.preventDefault()
    const n = Number(pg)
    if (!n) return
    let i = lessons.findIndex((l) => l.from && n >= l.from && n <= (l.to || l.from))
    if (i < 0) {
      // nearest lesson
      let best = -1
      let d = 1e9
      lessons.forEach((l, k) => {
        if (!l.from) return
        const dd = Math.min(Math.abs(n - l.from), Math.abs(n - (l.to || l.from)))
        if (dd < d) {
          d = dd
          best = k
        }
      })
      if (best >= 0 && d <= 3) i = best
    }
    if (i >= 0) {
      setMsg('')
      openLesson(i)
    } else setMsg(`صفحة ${n} مش في Unit ${unit.id} — جرّب «البحث بالصفحة» في الصفحة الرئيسية`)
  }

  const [target, setTarget] = useState(null)
  useEffect(() => setTarget(document.getElementById('ub-extra')), [])
  // two short lists instead of one long one: 1) the kind of lessons  2) one lesson of that kind
  const [kind, setKind] = useState('all')
  const [one, setOne] = useState('')
  const kindsHere = KINDS.filter((k) => lessons.some((l) => kindOf(l.title) === k.id))
  const inKind = lessons.map((l, i) => ({ l, i })).filter(({ l }) => kind === 'all' || kindOf(l.title) === kind)

  const scrollTo = (i) => setTimeout(() => refs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
  const pickKind = (k) => {
    setKind(k)
    setOne('')
    if (k === 'all') return setOpen([])
    const ids = lessons.map((l, i) => (kindOf(l.title) === k ? i : -1)).filter((i) => i >= 0)
    setOpen(ids)
    if (ids.length) scrollTo(ids[0])
  }
  const pickOne = (v) => {
    setOne(v)
    if (v === '') return
    const i = Number(v)
    setOpen([i])
    scrollTo(i)
  }

  const picker = (
    <>
      <label className="ub-field lesson-kind">
        <span className="ub-lbl ar keep">نوع التمارين</span>
        <select className="section-select" value={kind} onChange={(e) => pickKind(e.target.value)} aria-label="Kind of exercises">
          <option value="all">📚 الكل</option>
          {kindsHere.map((k) => (
            <option key={k.id} value={k.id}>
              {k.short}
            </option>
          ))}
        </select>
      </label>
      <label className="ub-field grow lesson-pick">
        <span className="ub-lbl ar keep">الدرس</span>
        <select className="section-select" value={one} onChange={(e) => pickOne(e.target.value)} aria-label="Choose a lesson">
          <option value="">{kind === 'all' ? 'اختار درس' : 'كل دروس النوع ده'}</option>
          {inKind.map(({ l, i }) => (
            <option key={i} value={String(i)}>
              {i + 1}. {l.title.replace(/^(Grammar|Vocabulary|Reading|Writing|Spelling Patterns)\s*[–-]\s*/i, '')}
            </option>
          ))}
        </select>
      </label>
    </>
  )

  const allPages = lessons.filter((l) => l.from)
  const first = allPages[0]
  const last = allPages[allPages.length - 1]

  return (
    <div>
      {target && createPortal(picker, target)}
      <section className="card exam-intro book-intro">
        <div>
          <h2>{title}</h2>
          <p className="ar">{titleAr}</p>
          {first && (
            <p className="muted small ar">
              Unit {unit.id} في الكتاب: {PAGE_WORD[book]} {first.from} → {last.to || last.from} · {lessons.length} دروس
            </p>
          )}
        </div>
        <form className="page-find" onSubmit={findPage}>
          <input type="number" min="1" value={pg} onChange={(e) => setPg(e.target.value)} placeholder="رقم الصفحة" />
          <button className="btn primary" type="submit">🔎 افتح الصفحة</button>
        </form>
        {msg && <p className="ar small no-msg">{msg}</p>}
        <div className="row-btns">
          <button className="btn sm" onClick={() => setOpen(open.length === lessons.length ? [] : lessons.map((_, i) => i))}>
            {open.length === lessons.length ? '▲ اقفل كل الدروس' : '▼ افتح كل الدروس'}
          </button>
          <button
            className="btn sm"
            onClick={() => {
              revealAll(!all)
              if (!all) setOpen(lessons.map((_, i) => i))
              setAll(!all)
            }}
          >
            {all ? 'Hide all answers · إخفاء الإجابات' : 'Show all answers · كل الإجابات'}
          </button>
        </div>
      </section>

      <div className="lessons">
        {kind !== 'all' && (
          <div className="kind-note ar keep">
            معروض: {(KINDS.find((k) => k.id === kind) || {}).short} بس ({inKind.length}) —{' '}
            <button className="link-btn" onClick={() => pickKind('all')}>اعرض كل الدروس</button>
          </div>
        )}
        {lessons.map((l, i) => {
          if (kind !== 'all' && kindOf(l.title) !== kind) return null
          const isOpen = open.includes(i)
          const r = range(l)
          return (
            <section key={i} className={`lesson ${isOpen ? 'open' : ''}`} ref={(el) => (refs.current[i] = el)} style={{ '--i': i }}>
              <button className="lesson-head" onClick={() => setOpen(isOpen ? open.filter((x) => x !== i) : [...open, i])}>
                <span className="lesson-n">{i + 1}</span>
                <span className="lesson-t">
                  <b>{l.title}</b>
                  <small className="muted">
                    {l.items.length} {l.items.length === 1 ? 'exercise' : 'exercises'}
                    {r && <span className="pg-badge">📄 {PAGE_WORD[book]} {r}</span>}
                  </small>
                </span>
                <span className="chev">{isOpen ? '▲' : '▼'}</span>
              </button>
              {isOpen && (
                <div className="lesson-body page-in">
                  <LessonHelp title={l.title} unit={unit} />
                  {l.items.map(({ s, pg: p }, j) => (
                    <Section key={j} s={s} num={`${j + 1}. `} pg={p} pword={PAGE_WORD[book]} />
                  ))}
                  <button className="btn sm close-lesson" onClick={() => {
                    setOpen(open.filter((x) => x !== i))
                    refs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}>▲ اقفل الدرس</button>
                </div>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}

/* ---------- lesson explanation ---------- */
const POS = { n: 'اسم', v: 'فعل', adj: 'صفة', adv: 'ظرف', phrase: 'عبارة', 'v/n': 'فعل / اسم', prep: 'حرف جر' }

function LessonHelp({ title, unit }) {
  const h = lessonHelp(title, unit.id)
  const [show, setShow] = useState(false)
  const rule = h.grammar.length > 0 || h.extra.some((k) => k !== 'tests')
  const words = h.vocab && h.vocab.length > 0
  const parts = []
  if (rule) parts.push('📘 شرح القاعدة')
  if (words) parts.push('🔤 شرح كلمات الدرس وطريقة حل أسئلتها')
  if (h.spelling) parts.push('🗣️ شرح النطق والإملاء')
  if (h.extra.includes('tests') && !rule) parts.push('📝 إزاي تحل الامتحان')
  if (!parts.length) {
    return h.link ? (
      <a className="next-step" href={`#/unit/${unit.id}/${h.link.tab}`}>
        📖 {h.link.en} · <span className="ar">{h.link.ar}</span> ▶
      </a>
    ) : null
  }
  return (
    <div className="lesson-help">
      <button className="help-btn" onClick={() => setShow(!show)}>
        <span>{show ? 'اقفل' : parts.join(' + ')}</span> <span>{show ? '▲' : '▼'}</span>
      </button>
      {show && (
        <div className="help-body page-in">
          {h.extra.map((k) => {
            const x = EXTRA[k]
            return (
              <div key={k} className="card notes-card">
                <h3>📌 {x.title}</h3>
                <ul className="ar">
                  {x.lines.map((ln, j) => (
                    <li key={j}>{ln}</li>
                  ))}
                </ul>
                {x.tip && <p className="tricks ar">{x.tip}</p>}
              </div>
            )
          })}
          {words && (
            <div className="card notes-card">
              <h3>📌 إزاي تحل سؤال الكلمات (اختار / أكمل الفراغ)</h3>
              <ol className="ar">
                <li>اقرأ الجملة كلها الأول، وحاول تفهم معناها بالعربي قبل ما تبص على الاختيارات.</li>
                <li>
                  حدّد نوع الكلمة الناقصة من مكانها: بعد <b dir="ltr">a / an / the / my</b> ← اسم. بعد{' '}
                  <b dir="ltr">to / can / will / didn't</b> ← فعل. بعد <b dir="ltr">is / was / feel / very</b> ← صفة.
                </li>
                <li>دوّر على كلمة في الجملة بتدلك على المعنى: مثلًا <b dir="ltr">hot / nervous</b> ← sweat، و <b dir="ltr">won the prize</b> ← proud.</li>
                <li>شيل الاختيارات اللي متأكد إنها غلط (نوعها غلط أو معناها مالوش علاقة)، وبعدين جرّب الباقي في الفراغ.</li>
                <li>اقرأ الجملة بالإجابة اللي اخترتها كاملة: لو المعنى مظبوط يبقى دي الإجابة.</li>
              </ol>
              {unit.tips && unit.tips.length > 0 && (
                <>
                  <h4 className="ar">💡 تريكات تفرّق بين الكلمات اللي شبه بعض</h4>
                  <ul className="ar">
                    {unit.tips.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}
          {words &&
            h.vocab.map((g) => (
              <div key={g.group} className="card">
                <h3>🔤 {g.group} – <span className="ar keep">الكلمة ومعناها ومثال عليها</span></h3>
                <div className="word-explain">
                  {g.words.map((w) => (
                    <div key={w.w} className="we">
                      <div className="we-top">
                        <b>{w.w}</b>
                        {w.pos && <span className="pos-chip ar keep">{POS[w.pos] || w.pos}</span>}
                        <Speak text={w.w} small />
                        <span className="we-ar ar keep">{w.ar}</span>
                      </div>
                      {w.def && <div className="we-def">📖 {w.def}</div>}
                      {w.ex && (
                        <div className="we-ex">
                          ✏️ <i>{w.ex}</i> <Speak text={w.ex} small />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          {h.spelling && (
            <div className="card notes-card">
              <h3>🗣️ {h.spelling.title}</h3>
              <ul className="ar">
                {(h.spelling.explain || []).map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
              {h.spelling.tricks && (
                <ul className="ar tricks">
                  {h.spelling.tricks.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {h.spelling && (
            <div className="card">
              <h3 className="ar">🔊 كلمات على كل نمط (اسمعها وكررها)</h3>
              <div className="ws-groups">
                {h.spelling.groups.map((g) => (
                  <div key={g.pattern || g.title} className="ws-group">
                    <div className="ws-pattern">{g.pattern || g.title}</div>
                    {g.note && <div className="muted small ar">{g.note}</div>}
                    <div className="ws-words">
                      {g.words.map((w) => (
                        <div key={w.w} className="ws-word">
                          <span>{w.w}</span> <span className="ar">{w.ar}</span> <Speak text={w.w} small />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {h.grammar.map(({ g, unit: uid }) => (
            <GrammarBlock key={g.title} g={g} unitLabel={`Grammar · Unit ${uid}`} />
          ))}
          {h.link && (
            <a className="next-step" href={`#/unit/${unit.id}/${h.link.tab}`}>
              📖 {h.link.en} · <span className="ar">{h.link.ar}</span> ▶
            </a>
          )}
        </div>
      )}
    </div>
  )
}

/* ---------- one exercise ---------- */
function McqItem({ q, opts, a }) {
  const ex = explainMcq(q, opts, a)
  return (
    <li>
      <p className="q">{q}</p>
      <div className="choose-opts">
        {opts.map((o, k) => (
          <span key={k}>{L(k)}) {o}</span>
        ))}
      </div>
      <Reveal>
        <p className="a">{L(a)}) {opts[a]}</p>
        {(ex.rules.length > 0 || ex.means.length > 0) && (
          <div className="why ar keep">
            {ex.rules.map((r, k) => (
              <p key={k}>💡 {r}</p>
            ))}
            {ex.means.length > 0 && (
              <p className="means">
                {ex.means.map((m, k) => (
                  <span key={k} className={m.ok ? 'ok' : ''}>
                    <b dir="ltr">{m.o}</b> = {m.ar}
                  </span>
                ))}
              </p>
            )}
          </div>
        )}
      </Reveal>
    </li>
  )
}

function Section({ s, num, pg, pword }) {
  const page = pg ? <span className="pg-badge sm">📄 {pword} {pg}</span> : null
  switch (s.t) {
    case 'mcq':
      return (
        <section className="card">
          <h3>{num}{s.title} {page}</h3>
          <ol className="qa">
            {s.items.map(([q, opts, a], j) => (
              <McqItem key={j} q={q} opts={opts} a={a} />
            ))}
          </ol>
        </section>
      )
    case 'qa':
      return (
        <section className="card">
          <h3>{num}{s.title} {page}</h3>
          {s.box && <Box words={s.box} />}
          <QA items={s.items} />
        </section>
      )
    case 'read':
      return (
        <section className="card">
          <h3>{num}{s.title} {page}</h3>
          {s.heading && <h4>{s.heading}</h4>}
          <div className="passage">
            <p>{s.text}</p>
            <Speak text={s.text} label="Listen" />
          </div>
          {s.mcq && s.mcq.length > 0 && (
            <>
              <h4>A) Choose the correct answer:</h4>
              <ol className="qa">
                {s.mcq.map(([q, opts, a], j) => (
                  <McqItem key={j} q={q} opts={opts} a={a} />
                ))}
              </ol>
            </>
          )}
          {s.qa && s.qa.length > 0 && (
            <>
              <h4>B) Answer the following questions:</h4>
              <QA items={s.qa} />
            </>
          )}
        </section>
      )
    case 'cloze':
      return (
        <section className="card">
          <h3>{num}{s.title} {page}</h3>
          {s.box && s.box.length > 0 && <Box words={s.box} />}
          <div className="passage">
            <p>{s.text}</p>
          </div>
          <Reveal>
            <ol className="cloze-ans">
              {s.answers.map((a, j) => (
                <li key={j} className="a">{a}</li>
              ))}
            </ol>
            {s.extra && <p className="muted small">{s.extra}</p>}
          </Reveal>
        </section>
      )
    case 'listen':
      return (
        <section className="card">
          <h3>🎧 {num}{s.title} {page}</h3>
          <p className="ar muted small">اضغط Listen واسمع النص، ثم أجب عن الأسئلة. يمكنك إظهار النص المكتوب بعد الحل.</p>
          <Speak text={s.text} label="Listen" />
          <QA items={s.qa} />
          <Reveal label="Show the listening text · نص الاستماع">
            <p>{s.text}</p>
          </Reveal>
        </section>
      )
    case 'write':
      return (
        <section className="card">
          <h3>✍️ {num}{s.title} {page}</h3>
          <p className="q">{s.prompt}</p>
          {s.words && <p className="muted">Guiding words: <b>{s.words}</b></p>}
          <Reveal label="Model answer · إجابة نموذجية">
            <div className="model">
              {s.model.split('\n').map((line, j) => (
                <p key={j}>{line}</p>
              ))}
              <Speak text={s.model} label="Listen" />
            </div>
          </Reveal>
        </section>
      )
    case 'note':
      return (
        <section className="card notes-card">
          <h3>📌 {s.title} {page}</h3>
          <ul>
            {s.lines.map((l, j) => (
              <li key={j} dir="auto">{l}</li>
            ))}
          </ul>
        </section>
      )
    case 'table':
      return (
        <section className="card">
          <h3>📋 {s.title} {page}</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>{s.head.map((h, j) => <th key={j}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {s.rows.map((r, j) => (
                  <tr key={j}>{r.map((c, k) => <td key={k}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )
    default:
      return null
  }
}

function Box({ words }) {
  return (
    <div className="word-box">
      {words.map((b) => (
        <span key={b}>{b}</span>
      ))}
    </div>
  )
}

function QA({ items }) {
  return (
    <ol className="qa">
      {items.map(([q, a], j) => (
        <li key={j}>
          <p className="q">{q}</p>
          <Reveal>
            <p className="a">{a}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}
