import Speak from './Speak.jsx'
import Reveal from './Reveal.jsx'

export default function WritingTab({ unit }) {
  const w = unit.writing
  return (
    <div>
      <section className="card">
        <h2>✍️ Improve Your Writing: {w.focus}</h2>
        <div className="ar explain">
          {w.explain.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <ul className="examples">
          {w.examples.map((e, i) => (
            <li key={i}>
              <div className="ex-line">
                <span>{e.en}</span>
                <Speak text={e.en} small />
              </div>
              <div className="ar small">{e.ar}</div>
            </li>
          ))}
        </ul>
        {w.practice && (
          <>
            <h4>Practice · تدريب</h4>
            <ol className="qa">
              {w.practice.map((q, i) => (
                <li key={i}>
                  <p className="q">{q.q}</p>
                  <Reveal>
                    <p className="a">{q.a}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </>
        )}
      </section>

      <section className="card">
        <h2>📄 Writing Task: {w.task}</h2>
        <h4>How to write it · خطوات الكتابة</h4>
        <ol className="ar steps">
          {w.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
        {w.useful && (
          <>
            <h4>Useful phrases · عبارات مفيدة</h4>
            <div className="phrases">
              {w.useful.map((p, i) => (
                <div key={i} className="phrase">
                  <span>{p.en}</span>
                  <Speak text={p.en} small />
                  <span className="ar">{p.ar}</span>
                </div>
              ))}
            </div>
          </>
        )}
        <h4>⭐ Model answer · الإجابة النموذجية</h4>
        <div className="model">
          {w.model.split('\n').map((line, i) => (
            <p key={i}>{line}</p>
          ))}
          <Speak text={w.model} label="Listen" />
        </div>
        {w.modelAr && <p className="ar muted">{w.modelAr}</p>}
      </section>
    </div>
  )
}
