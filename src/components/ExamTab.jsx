import { useEffect, useState } from 'react'
import { exams } from '../data/exams.js'
import Reveal, { revealAll, resetRevealAll } from './Reveal.jsx'
import Speak from './Speak.jsx'

const L = (i) => String.fromCharCode(97 + i)

export default function ExamTab({ unit }) {
  const ex = exams[unit.id]
  const [all, setAll] = useState(false)
  useEffect(() => () => resetRevealAll(), [])
  if (!ex) return <p className="card">Coming soon.</p>

  return (
    <div>
      <section className="card exam-intro">
        <h2>📋 Exam Practice · نماذج امتحانات</h2>
        <p className="ar">
          أسئلة على نمط الكتب الخارجية والامتحانات: اختيار من متعدد، أكمل، صحّح الخطأ، أعد الكتابة، حوار، وقطعة قراءة — كلها بالإجابات النموذجية.
        </p>
        <button
          className="btn"
          onClick={() => {
            revealAll(!all)
            setAll(!all)
          }}
        >
          {all ? 'Hide all answers · إخفاء الإجابات' : 'Show all answers'}
        </button>
      </section>

      <section className="card">
        <h3>A. Choose the correct answer · اختر الإجابة الصحيحة</h3>
        <ol className="qa">
          {ex.choose.map(([q, opts, a], i) => (
            <li key={i}>
              <p className="q">{q}</p>
              <div className="choose-opts">
                {opts.map((o, j) => (
                  <span key={j}>
                    {L(j)}) {o}
                  </span>
                ))}
              </div>
              <Reveal>
                <p className="a">
                  {L(a)}) {opts[a]}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="card">
        <h3>B. Complete with words from the box · أكمل من الصندوق</h3>
        <div className="word-box">
          {ex.complete.box.map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
        <ol className="qa">
          {ex.complete.items.map(([q, a], i) => (
            <li key={i}>
              <p className="q">{q}</p>
              <Reveal>
                <p className="a">{a}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="card">
        <h3>C. Find and correct the mistake · صحّح الخطأ</h3>
        <ol className="qa">
          {ex.correct.map(([w, r], i) => (
            <li key={i}>
              <p className="q">{w}</p>
              <Reveal>
                <p className="a">{r}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="card">
        <h3>D. Rewrite / Do as shown between brackets · أعد الكتابة</h3>
        <ol className="qa">
          {ex.rewrite.map(([q, a], i) => (
            <li key={i}>
              <p className="q">{q}</p>
              <Reveal>
                <p className="a">{a}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="card">
        <h3>E. Complete the dialogue · أكمل الحوار</h3>
        <ol className="qa">
          {ex.dialogue.map(([q, a], i) => (
            <li key={i}>
              <p className="q">{q}</p>
              <Reveal label="Model answer · إجابة نموذجية">
                <p className="a">{a}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="card">
        <h3>F. Read and answer · اقرأ ثم أجب</h3>
        <h4>{ex.passage.title}</h4>
        <div className="passage">
          <p>{ex.passage.text}</p>
          <Speak text={ex.passage.text} label="Listen" />
        </div>
        <h4>Choose the correct answer:</h4>
        <ol className="qa">
          {ex.passage.mcq.map(([q, opts, a], i) => (
            <li key={i}>
              <p className="q">{q}</p>
              <div className="choose-opts">
                {opts.map((o, j) => (
                  <span key={j}>
                    {L(j)}) {o}
                  </span>
                ))}
              </div>
              <Reveal>
                <p className="a">
                  {L(a)}) {opts[a]}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
        <h4>Answer the questions:</h4>
        <ol className="qa">
          {ex.passage.questions.map(([q, a], i) => (
            <li key={i}>
              <p className="q">{q}</p>
              <Reveal>
                <p className="a">{a}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
