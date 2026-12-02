import Speak from './Speak.jsx'
import Reveal from './Reveal.jsx'

export default function ReadingTab({ unit }) {
  return (
    <div>
      {unit.readings.map((r, i) => (
        <section key={i} className="card">
          <div className="reading-head">
            <span className={`badge ${r.kind === 'Fiction' ? 'fic' : 'nonfic'}`}>{r.kind}</span>
            <h2>{r.title}</h2>
          </div>

          <div className="strategy">
            <strong>Reading strategy: {r.strategy}</strong>
            <p className="ar">{r.strategyAr}</p>
          </div>

          <h4>What is it about? · عن ماذا يتحدث النص؟</h4>
          <div className="para">
            <p>{r.summary}</p>
            <Speak text={r.summary} label="Listen" />
          </div>
          <p className="ar">{r.summaryAr}</p>

          {r.points && (
            <>
              <h4>Key ideas · الأفكار الأساسية</h4>
              <ul className="points">
                {r.points.map((p, j) => (
                  <li key={j}>
                    <span>{p.en}</span>
                    <span className="ar"> — {p.ar}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {r.questions && (
            <>
              <h4>Comprehension questions with model answers · أسئلة الفهم بالإجابات النموذجية</h4>
              <ol className="qa">
                {r.questions.map((q, j) => (
                  <li key={j}>
                    <p className="q">{q.q}</p>
                    <Reveal>
                      <p className="a">{q.a}</p>
                      {q.ar && <p className="ar small">{q.ar}</p>}
                    </Reveal>
                  </li>
                ))}
              </ol>
            </>
          )}
        </section>
      ))}

      {unit.oracy && (
        <section className="card">
          <h2>🗣️ Oracy · مهارة التحدث: {unit.oracy.skill}</h2>
          <p className="ar">{unit.oracy.ar}</p>
          <div className="phrases">
            {unit.oracy.phrases.map((p, i) => (
              <div key={i} className="phrase">
                <span>{p.en}</span>
                <Speak text={p.en} small />
                <span className="ar">{p.ar}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
