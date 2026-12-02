// The home headline: "Primary Path 4" filled with a slowly flowing colour gradient
// (the same blue → purple → orange as the logo and the share image).
// On load the letters rise in one after another and a hand-drawn line is drawn under them.
const WORD = 'Primary Path'

export default function HeroTitle() {
  return (
    <h1 className="ht" aria-label="Primary Path 4">
      <span className="ht-row" aria-hidden="true">
        <span className="ht-word">
          {WORD.split('').map((ch, i) => (
            <span key={i} className="ht-l" style={{ '--i': i }}>
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
        </span>
        <span className="ht-four">4</span>
      </span>
      <svg className="ht-line" viewBox="0 0 400 18" preserveAspectRatio="none" aria-hidden="true">
        <path d="M4 12 C 80 4, 160 16, 240 8 S 360 6, 396 10" />
      </svg>
    </h1>
  )
}
