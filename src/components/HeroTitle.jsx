import { useEffect, useState } from 'react'

// The home headline: "Primary Path 4" written on a strip of coloured paper held by tape.
// Every few seconds (or on tap) the paper changes colour and shape and the letters hop.
const THEMES = [
  { bg: '#ffd84d', ink: '#1e2347', four: '#3d4bd6', shape: '14px' },
  { bg: '#ff9ec4', ink: '#3b0d24', four: '#1e2347', shape: '44px 10px 44px 10px' },
  { bg: '#74e3b5', ink: '#0b3a28', four: '#d93c47', shape: '999px' },
  { bg: '#9ccfff', ink: '#0f2747', four: '#e8701a', shape: '8px 36px 8px 36px' },
  { bg: '#3d4bd6', ink: '#ffffff', four: '#ffd84d', shape: '22px' },
  { bg: '#ffb15c', ink: '#3a1d00', four: '#12935a', shape: '60px 14px 30px 14px' },
]
const WORD = 'Primary Path'

export default function HeroTitle() {
  const [n, setN] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setN((x) => x + 1), 3800)
    return () => clearInterval(t)
  }, [paused])

  const t = THEMES[n % THEMES.length]
  const next = () => setN((x) => x + 1)

  return (
    <h1
      className="ht"
      aria-label="Primary Path 4"
      title="دوس عشان تغيّر اللون"
      onClick={next}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{ '--t-bg': t.bg, '--t-ink': t.ink, '--t-four': t.four, '--t-shape': t.shape }}
    >
      <span className="ht-strip" aria-hidden="true">
        <span className={`ht-word ${n === 0 ? 'first' : 'hop'}`} key={n}>
          {WORD.split('').map((ch, i) => (
            <span key={i} className={ch === ' ' ? 'ht-sp' : 'ht-l'} style={{ '--i': i }}>
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
        </span>
        <span className="ht-four" key={'f' + n}>4</span>
        <span className="ht-spark s1">✦</span>
        <span className="ht-spark s2">✦</span>
        <span className="ht-spark s3">✧</span>
      </span>
    </h1>
  )
}
