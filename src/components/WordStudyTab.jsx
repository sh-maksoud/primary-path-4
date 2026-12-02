import Speak from './Speak.jsx'

export default function WordStudyTab({ unit }) {
  const ws = unit.wordStudy
  return (
    <section className="card">
      <h2>🗣️ {ws.title}</h2>
      <div className="ar explain">
        {ws.explain.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <div className="ws-groups">
        {ws.groups.map((g, i) => (
          <div key={i} className="ws-group">
            <div className="ws-pattern">{g.pattern}</div>
            {g.note && <div className="ar small muted">{g.note}</div>}
            <div className="ws-words">
              {g.words.map((w) => (
                <span key={w.w} className="ws-word">
                  <span>{w.w}</span>
                  <span className="ar small">{w.ar}</span>
                  <Speak text={w.w} small />
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      {ws.tricks && (
        <div className="tricks">
          <h4>💡 Tricks · تريكات</h4>
          <ul className="ar">
            {ws.tricks.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
      )}
      {ws.twister && (
        <div className="twister">
          <h4>👅 Tongue twister · جملة لتدريب اللسان</h4>
          <p>
            {ws.twister} <Speak text={ws.twister} label="Listen" />
          </p>
        </div>
      )}
    </section>
  )
}
