import { useState } from 'react'
import { addLearned, isLearned } from './progress.js'

// ☆ / ★ button: save a word to "My saved words" to review later.
export default function SaveStar({ w, ar, unit }) {
  const [on, setOn] = useState(isLearned(w))
  return (
    <button
      type="button"
      className={`save-star ${on ? 'on' : ''}`}
      onClick={(e) => {
        e.stopPropagation()
        addLearned({ w, ar, unit })
        setOn(isLearned(w))
      }}
      title={on ? 'محفوظة في كلماتي — اضغط للإزالة' : 'احفظ في كلماتي للمراجعة'}
      aria-pressed={on}
    >
      {on ? '★' : '☆'}
    </button>
  )
}
