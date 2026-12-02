import { useEffect, useState } from 'react'

// "Show answer" toggle. Listens for a global show-all event.
export default function Reveal({ children, label = 'Show answer · الإجابة' }) {
  const [open, setOpen] = useState(false)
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
  window.dispatchEvent(new CustomEvent('pp4-reveal-all', { detail: open }))
}
