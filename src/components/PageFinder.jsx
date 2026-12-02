import { useState } from 'react'
import { units } from '../data/index.js'
import { loadBook } from '../books.js'
import { bookPages } from '../data/bookPages.js'
import { toLessons } from './BookTab.jsx'

const BOOKS = [
  { id: 'elite', label: '⭐ Elite · إيليت' },
  { id: 'diamond', label: '💎 Diamond · دايموند' },
  { id: 'sheet', label: '📄 School Sheet · الشيت' },
]

// Search the external books by page number, or jump to a unit.
export default function PageFinder() {
  const [book, setBook] = useState('elite')
  const [pg, setPg] = useState('')
  const [unit, setUnit] = useState('')
  const [msg, setMsg] = useState('')

  const go = async (e) => {
    e.preventDefault()
    const n = Number(pg)
    const b = BOOKS.find((x) => x.id === book)
    if (!n) {
      if (unit) window.location.hash = `#/unit/${unit}/${book}`
      return
    }
    const data = await loadBook(book)
    let best = null
    Object.keys(data).forEach((u) => {
      const lessons = toLessons(data[u], bookPages[book][u])
      lessons.forEach((l, i) => {
        if (!l.from) return
        const d = n < l.from ? l.from - n : n > (l.to || l.from) ? n - (l.to || l.from) : 0
        if (!best || d < best.d) best = { u, i, d, l }
      })
    })
    if (best && best.d <= 3) {
      setMsg('')
      window.location.hash = `#/unit/${best.u}/${book}/L${best.i}`
    } else setMsg(`مفيش صفحة ${n} في ${b.label.split('·')[0]} (الترم الأول)`)
  }

  return (
    <form className="card finder" onSubmit={go}>
      <h3>🔎 ابحث بالصفحة أو بالوحدة</h3>
      <div className="finder-row">
        <select value={book} onChange={(e) => setBook(e.target.value)}>
          {BOOKS.map((b) => (
            <option key={b.id} value={b.id}>{b.label}</option>
          ))}
        </select>
        <input type="number" min="1" value={pg} onChange={(e) => setPg(e.target.value)} placeholder="رقم الصفحة" />
        <span className="muted ar">أو</span>
        <select value={unit} onChange={(e) => setUnit(e.target.value)}>
          <option value="">📚 اختر الوحدة</option>
          {units.map((u) => (
            <option key={u.id} value={u.id}>Unit {u.id} – {u.title}</option>
          ))}
        </select>
        <button className="btn primary" type="submit">افتح ▶</button>
      </div>
      {msg && <p className="ar small no-msg">{msg}</p>}
    </form>
  )
}
