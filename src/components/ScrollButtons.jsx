import { useEffect, useState } from 'react'

// Two separate buttons:
//  ↩ رجوع  – goes back to the previous page, at the same place you left it
//  ⬆ للأعلى – jumps to the top of the current page
export default function ScrollButtons() {
  const [y, setY] = useState(0)
  const [depth, setDepth] = useState(() => {
    try {
      return Number(sessionStorage.getItem('pp4-depth') || 0)
    } catch {
      return 0
    }
  })

  useEffect(() => {
    const on = () => setY(window.scrollY)
    // count pages visited inside the site, so "back" never leaves the site
    const onHash = (e) => {
      setDepth((d) => {
        const n = e && e.isBack ? Math.max(0, d - 1) : d + 1
        try {
          sessionStorage.setItem('pp4-depth', String(n))
        } catch {
          /* ignore */
        }
        return n
      })
    }
    const onChange = () => {
      if (window.__pp4Back) {
        window.__pp4Back = false
        onHash({ isBack: true })
      } else onHash()
    }
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('hashchange', onChange)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('hashchange', onChange)
    }
  }, [])

  const max = document.documentElement.scrollHeight - window.innerHeight
  const pct = max > 0 ? Math.min(100, (y / max) * 100) : 0

  return (
    <>
      <div className="read-progress" style={{ width: pct + '%' }} />
      {depth > 0 && (
        <button
          className="fab fab-back"
          onClick={() => {
            window.__pp4Back = true
            window.history.back()
          }}
          title="Back to the previous page"
        >
          ↩ <span className="ar keep">رجوع</span>
        </button>
      )}
      {y > 500 && (
        <button
          className="fab fab-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          title="Back to top"
          aria-label="Back to top"
        >
          ⬆
        </button>
      )}
    </>
  )
}
