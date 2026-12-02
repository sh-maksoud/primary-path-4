import { useEffect, useState } from 'react'

// "Show answer" toggle. Listens for a global show-all event.
// `allOpen` remembers the last show-all / hide-all, so answers in a lesson
// opened afterwards follow it too.
let allOpen = false

export default function Reveal({ children, label = 'Show answer · الإجابة' }) {
  const [open, setOpen] = useState(() => allOpen)
  useEffect(() => {
    const on = (e) => setOpen(e.detail)
    window.addEventListener('pp4-reveal-all', on)
    return () => window.removeEventListener('pp4-reveal-all', on)
  }, [])
  return (
    <div className="reveal">
      <button type="button" className={`reveal-btn ${open ? 'open' : ''}`} onClick={() => setOpen((o) => !o)}>
        {open ? 'Hide · إخفاء' : label}
      </button>
      {open && <div className="reveal-body">{children}</div>}
    </div>
  )
}

export function revealAll(open) {
  allOpen = open
  window.dispatchEvent(new CustomEvent('pp4-reveal-all', { detail: open }))
}

// call when a page with a show-all button closes, so the next page starts hidden
export function resetRevealAll() {
  allOpen = false
}
