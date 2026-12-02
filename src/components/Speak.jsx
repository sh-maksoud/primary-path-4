import { useEffect, useState, useId } from 'react'
import { subscribe, toggle, getCurrent } from '../speech.js'

// Single play/stop toggle button for any English text.
export default function Speak({ text, label, small }) {
  const id = useId()
  const [playing, setPlaying] = useState(getCurrent() === id)

  useEffect(() => subscribe((cur) => setPlaying(cur === id)), [id])

  return (
    <button
      type="button"
      className={`speak ${small ? 'speak-sm' : ''} ${playing ? 'playing' : ''}`}
      onClick={(e) => {
        e.stopPropagation()
        toggle(id, text)
      }}
      title={playing ? 'Stop' : 'Listen'}
      aria-label={playing ? 'Stop' : `Listen: ${text}`}
    >
      {/* fixed-size icon + both labels kept in the layout → the button never changes width */}
      <span className="speak-icon" aria-hidden="true">{playing ? <i className="sq" /> : '🔊'}</span>
      {label && (
        <span className="speak-lbl">
          <span className={playing ? 'hid' : ''}>{label}</span>
          <span className={playing ? '' : 'hid'}>Stop</span>
        </span>
      )}
    </button>
  )
}
