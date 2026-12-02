import { useState } from 'react'

// Two (or more) tabs side by side. The first one is on the RIGHT (Arabic reading order).
export default function SubTabs({ id, items, render }) {
  const key = 'pp4-sub-' + id
  const [cur, setCur] = useState(() => {
    try {
      const v = Number(sessionStorage.getItem(key))
      return v >= 0 && v < items.length ? v : 0
    } catch {
      return 0
    }
  })
  const pick = (i) => {
    setCur(i)
    try {
      sessionStorage.setItem(key, String(i))
    } catch {
      /* ignore */
    }
  }
  return (
    <div>
      <div className="subtabs" dir="rtl" role="tablist">
        {items.map((it, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={cur === i}
            className={`subtab ${cur === i ? 'on' : ''}`}
            onClick={() => pick(i)}
          >
            <span className="st-n">{it.label}</span>
            <span className="st-t" dir="ltr">{it.title}</span>
            {it.sub && <span className="st-s ar keep">{it.sub}</span>}
          </button>
        ))}
      </div>
      <div className="page-in" key={cur}>
        {render(cur)}
      </div>
    </div>
  )
}
