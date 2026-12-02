import { units } from '../data/index.js'
import VocabTab from './VocabTab.jsx'
import ReadingTab from './ReadingTab.jsx'
import GrammarBlock from './GrammarBlock.jsx'
import WordStudyTab from './WordStudyTab.jsx'
import WritingTab from './WritingTab.jsx'
import PracticeTab from './PracticeTab.jsx'
import Quiz from './Quiz.jsx'
import ExamTab from './ExamTab.jsx'
import BookTab from './BookTab.jsx'
import SubTabs from './SubTabs.jsx'
import { BOOK_UNITS, useBook } from '../books.js'

const BOOKS = {
  sheet: { title: '📄 School Sheet – 1st Term', titleAr: 'شيت المدرسة – الترم الأول (بالإجابات النموذجية)' },
  diamond: { title: '💎 Diamond Book', titleAr: 'كتاب دايموند – بالإجابات النموذجية' },
  elite: { title: '⭐ Elite Book', titleAr: 'كتاب إيليت – بالإجابات النموذجية' },
}

const TABS = [
  { id: 'sheet', en: 'School Sheet', ar: 'الشيت', icon: '📄', book: true, g: 'books' },
  { id: 'elite', en: 'Elite', ar: 'إيليت', icon: '⭐', book: true, g: 'books' },
  { id: 'diamond', en: 'Diamond', ar: 'دايموند', icon: '💎', book: true, g: 'books' },
  { id: 'vocab', en: 'Vocabulary', ar: 'الكلمات', icon: '🔤', g: 'learn' },
  { id: 'reading', en: 'Reading', ar: 'القراءة', icon: '📖', g: 'learn' },
  { id: 'grammar', en: 'Grammar', ar: 'القواعد', icon: '🧩', g: 'learn' },
  { id: 'phonics', en: 'Word Study', ar: 'النطق والإملاء', icon: '🗣️', g: 'learn' },
  { id: 'writing', en: 'Writing', ar: 'الكتابة', icon: '✍️', g: 'learn' },
  { id: 'practice', en: 'Extra Practice', ar: 'تدريبات إضافية بالحل', icon: '📝', g: 'practice' },
  { id: 'exam', en: 'Exam Practice', ar: 'نماذج امتحانات', icon: '📋', g: 'practice' },
  { id: 'quiz', en: 'Quiz', ar: 'اختبر نفسك', icon: '🏆', g: 'practice' },
]

const GROUPS = [
  { id: 'books', en: 'Books', ar: '① الكتب الخارجية', color: '#c2410c' },
  { id: 'learn', en: 'Learn', ar: '② تعلّم', color: '#2456d6' },
  { id: 'practice', en: 'Practise', ar: '③ تدرّب', color: '#17924b' },
]

export default function UnitPage({ unit, tab: tabProp, focus }) {
  const idx = units.findIndex((u) => u.id === unit.id)
  const prev = units[idx - 1]
  const next = units[idx + 1]

  const visible = TABS.filter((t) => !t.book || BOOK_UNITS[t.id].includes(unit.id))
  const tab = visible.some((t) => t.id === tabProp) ? tabProp : visible[0].id
  const ci = visible.findIndex((t) => t.id === tab)
  const cur = visible[ci]

  let body
  switch (tab) {
    case 'reading':
      body = <ReadingTab unit={unit} />
      break
    case 'grammar':
      body = (
        <SubTabs
          id={`g-${unit.id}`}
          items={unit.grammar.map((g, i) => ({ label: `Grammar ${i + 1}`, title: g.title, sub: g.titleAr }))}
          render={(i) => <GrammarBlock g={unit.grammar[i]} n={i + 1} />}
        />
      )
      break
    case 'phonics':
      body = <WordStudyTab unit={unit} />
      break
    case 'writing':
      body = <WritingTab unit={unit} />
      break
    case 'practice':
      body = <PracticeTab unit={unit} />
      break
    case 'sheet':
    case 'diamond':
    case 'elite': {
      const b = BOOKS[tab]
      body = <BookLoader key={tab + unit.id} book={tab} unit={unit} title={b.title} titleAr={b.titleAr} focus={focus} />
      break
    }
    case 'exam':
      body = <ExamTab unit={unit} />
      break
    case 'quiz':
      body = <Quiz key={unit.id} questions={unit.quiz} storeKey={`unit-${unit.id}`} />
      break
    default:
      body = <VocabTab unit={unit} />
  }

  return (
    <div style={{ '--c': unit.color }}>
      <section className="page-head unit-head">
        <div className="unit-head-emoji">{unit.emoji}</div>
        <div>
          <div className="unit-num">Unit {unit.id}</div>
          <h1>{unit.title}</h1>
          <p className="ar big-ar">{unit.titleAr}</p>
          {unit.intro && <p className="ar muted">{unit.intro}</p>}
        </div>
      </section>

      {/* always-visible bar: which unit + which section, with a list to jump anywhere */}
      <div className="unit-bar">
        <label className="ub-field">
          <span className="ub-lbl ar keep">الوحدة</span>
          <select
            className="unit-pick"
            value={unit.id}
            onChange={(e) => (window.location.hash = `#/unit/${e.target.value}/${tab}`)}
            aria-label="Choose a unit"
          >
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.emoji} Unit {u.id} – {u.title}
              </option>
            ))}
          </select>
        </label>
        <label className="ub-field grow">
          <span className="ub-lbl ar keep">القسم</span>
        <SectionSelect unit={unit} visible={visible} tab={tab} />
        </label>
        {/* book tabs put their lesson list here, so it stays fixed with the unit bar */}
        <div id="ub-extra" className="ub-extra" />
      </div>

      <nav className="tabs" aria-label="Sections">
        {GROUPS.map((g) => {
          const list = visible.filter((t) => t.g === g.id)
          if (!list.length) return null
          return (
            <div key={g.id} className={`tab-group ${cur && cur.g === g.id ? 'cur' : ''}`}>
              <div className="tab-group-t ar keep">{g.ar}</div>
              <div className="tab-group-row">
                {list.map((t) => (
                  <a key={t.id} href={`#/unit/${unit.id}/${t.id}`} className={tab === t.id ? 'tab active' : 'tab'}>
                    <span className="tab-ic">{t.icon}</span>
                    <span className="tab-en">{t.en}</span>
                  </a>
                ))}
              </div>
            </div>
          )
        })}
      </nav>

      <div className="tab-body page-in" key={tab}>{body}</div>

      <div className="goto card">
        <span className="ar keep">📂 روح لقسم تاني في Unit {unit.id}:</span>
        <SectionSelect unit={unit} visible={visible} tab={tab} />
      </div>

      <div className="pager">
        {prev ? <a href={`#/unit/${prev.id}`}>← Unit {prev.id}</a> : <span />}
        <a href="#/">All units</a>
        {next ? <a href={`#/unit/${next.id}`}>Unit {next.id} →</a> : <span />}
      </div>
    </div>
  )
}

function SectionSelect({ unit, visible, tab }) {
  return (
    <select
      className="section-select"
      value={tab}
      onChange={(e) => (window.location.hash = `#/unit/${unit.id}/${e.target.value}`)}
      aria-label="Choose a section"
    >
      {GROUPS.map((g) => {
        const list = visible.filter((t) => t.g === g.id)
        if (!list.length) return null
        return (
          <optgroup key={g.id} label={g.ar}>
            {list.map((t) => (
              <option key={t.id} value={t.id}>
                {t.icon} {t.en} – {t.ar}
              </option>
            ))}
          </optgroup>
        )
      })}
    </select>
  )
}

function BookLoader({ book, unit, title, titleAr, focus }) {
  const data = useBook(book)
  if (!data)
    return (
      <div className="card loading-book">
        <span className="spinner" aria-hidden="true" />
        <span className="ar keep">جاري تحميل الكتاب…</span>
      </div>
    )
  if (!data[unit.id]) return <p className="card">Not available for this unit yet.</p>
  return <BookTab book={book} unit={unit} sections={data[unit.id]} title={title} titleAr={titleAr} focus={focus} />
}
