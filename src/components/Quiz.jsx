import { useEffect, useMemo, useState } from 'react'
import { saveBest, getBest, starsFor } from './progress.js'
import Confetti from './Confetti.jsx'

function shuffle(a) {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

export default function Quiz({ questions, storeKey }) {
  const [seed, setSeed] = useState(0)
  const qs = useMemo(() => shuffle(questions), [questions, seed])
  const [answers, setAnswers] = useState({})
  const done = Object.keys(answers).length === qs.length
  const correct = qs.filter((q, i) => answers[i] === q.answer).length
  const pct = qs.length ? Math.round((correct / qs.length) * 100) : 0
  const best = getBest(storeKey)

  useEffect(() => {
    if (done) saveBest(storeKey, pct)
  }, [done, pct, storeKey])

  return (
    <div>
      <div className="quiz-bar card">
        <span>
          Answered {Object.keys(answers).length} / {qs.length} · Correct: <strong>{correct}</strong>
        </span>
        {best !== null && <span>⭐ Best: {best}%</span>}
        <button
          className="btn"
          onClick={() => {
            setAnswers({})
            setSeed((s) => s + 1)
          }}
        >
          🔄 New try
        </button>
      </div>

      {qs.map((q, i) => {
        const chosen = answers[i]
        const answered = chosen !== undefined
        return (
          <div key={seed + '-' + i} className="card quiz-q">
            <p className="q">
              <span className="qn">{i + 1}</span> {q.q}
            </p>
            <div className="opts">
              {q.options.map((o, j) => {
                let cls = 'opt'
                if (answered && j === q.answer) cls += ' right'
                else if (answered && j === chosen) cls += ' wrong'
                return (
                  <button
                    key={j}
                    className={cls}
                    disabled={answered}
                    onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}
                  >
                    {String.fromCharCode(97 + j)}) {o}
                  </button>
                )
              })}
            </div>
            {answered && (
              <p className={`feedback ${chosen === q.answer ? 'ok' : 'no'}`}>
                {chosen === q.answer ? '✓ Correct! ' : `✗ The answer is: ${q.options[q.answer]}. `}
                {q.why && <span className="ar">{q.why}</span>}
              </p>
            )}
          </div>
        )
      })}

      {done && (
        <div className="card result pop-in">
          {pct >= 80 && <Confetti />}
          <div className="stars">
            {[1, 2, 3].map((n) => (
              <span key={n} className={n <= starsFor(pct) ? 'st on' : 'st'} style={{ '--d': n * 200 + 'ms' }}>★</span>
            ))}
          </div>
          <h2>
            Your score: {correct} / {qs.length} ({pct}%)
          </h2>
          <p className="ar">
            {pct >= 90 ? 'Excellent! You are ready for the exam 🌟' : pct >= 70 ? 'Very good! Check the wrong answers and try again 👍' : 'Review the grammar and words, then try again 💪'}
          </p>
        </div>
      )}
    </div>
  )
}
