import { useEffect, useId, useRef, useState } from 'react'
import { readAlong, subscribe, getCurrent } from '../speech.js'

// Splits a text into sentences.
export function sentencesOf(text) {
  return (text.match(/[^.!?]+[.!?]+["”’)]*\s*|[^.!?]+$/g) || [text]).map((s) => s.trim()).filter(Boolean)
}

// A passage that can be read aloud from start to end; the sentence being read is highlighted.
export default function ReadAlong({ text }) {
  const id = useId()
  const parts = sentencesOf(text)
  const [cur, setCur] = useState(-1)
  const [playing, setPlaying] = useState(getCurrent() === id)
  const refs = useRef([])

  useEffect(() => subscribe((c) => setPlaying(c === id)), [id])
  useEffect(() => {
    if (cur >= 0) refs.current[cur]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [cur])

  return (
    <div className="read-along">
      <button
        type="button"
        className={`btn sm ra-btn ${playing ? 'on' : ''}`}
        onClick={(e) => {
          e.stopPropagation()
          readAlong(id, parts, setCur)
        }}
      >
        {playing ? '■ Stop reading' : '▶ Read aloud'}
      </button>
      <p className="ra-text">
        {parts.map((s, i) => (
          <span key={i} ref={(el) => (refs.current[i] = el)} className={i === cur ? 'ra-on' : ''}>
            {s}{' '}
          </span>
        ))}
      </p>
    </div>
  )
}
