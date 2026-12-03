import { useEffect, useMemo, useRef, useState } from 'react'
import { units } from '../data/index.js'
import { allVocab } from '../dict.js'
import { addPoints, getPoints } from './progress.js'
import { toggle as speakText } from '../speech.js'
import Speak from './Speak.jsx'
import Confetti from './Confetti.jsx'

const GAMES = [
  { id: 'match', icon: '🧩', en: 'Match it', ar: 'Match each word with its meaning', color: '#2456d6' },
  { id: 'meaning', icon: '⚡', en: 'Meaning race', ar: 'Pick the right meaning in 60 seconds', color: '#c2410c' },
  { id: 'spell', icon: '🎧', en: 'Listen & spell', ar: 'Hear the word and type it', color: '#17924b' },
  { id: 'scramble', icon: '🔀', en: 'Unscramble', ar: 'Put the letters in order', color: '#7b3fe4' },
]

function shuffle(a) {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}
const say = (t) => speakText('game-' + Math.random(), t)

function useWords(unitId) {
  return useMemo(() => {
    const list = allVocab.filter((w) => (unitId ? w.unit === unitId : true) && w.ar)
    // keep one entry per word
    const seen = new Set()
    return list.filter((w) => (seen.has(w.w) ? false : seen.add(w.w)))
  }, [unitId])
}

export default function Games({ game }) {
  const [unitId, setUnitId] = useState(0)
  const [pts, setPts] = useState(getPoints())
  const words = useWords(unitId)
  const g = GAMES.find((x) => x.id === game)
  const win = (n) => {
    addPoints(n)
    setPts(getPoints())
  }

  return (
    <div className="games">
      <section className="hero small-hero hero-flex">
        <div>
          <h1>🎮 Word games</h1>
          <p className="muted">Play and learn the words of each unit. Every right answer earns ⭐ points.</p>
        </div>
        <div className="points-badge">⭐ {pts}</div>
      </section>

      <div className="card">
        <div className="chips">
          <button className={!unitId ? 'chip on' : 'chip'} onClick={() => setUnitId(0)}>All units</button>
          {units.map((u) => (
            <button key={u.id} className={unitId === u.id ? 'chip on' : 'chip'} onClick={() => setUnitId(u.id)}>
              {u.emoji} {u.id}
            </button>
          ))}
        </div>
      </div>

      {!g ? (
        <div className="game-grid">
          {GAMES.map((x, i) => (
            <a key={x.id} className="game-card" href={`#/games/${x.id}`} style={{ '--c': x.color, '--i': i }}>
              <span className="game-ic">{x.icon}</span>
              <b>{x.en}</b>
              <span className="muted small">{x.ar}</span>
            </a>
          ))}
        </div>
      ) : (
        <div className="game">
          <div className="game-switch">
            <a className="btn sm" href="#/games">◀ All games</a>
            {GAMES.map((x) => (
              <a key={x.id} href={`#/games/${x.id}`} className={`gs ${x.id === game ? 'on' : ''}`} style={{ '--c': x.color }}>
                {x.icon} <span className="ar keep">{x.ar.split(' (')[0]}</span>
              </a>
            ))}
          </div>
          <h2 className="game-title">{g.icon} {g.en} · <span className="ar keep">{g.ar}</span></h2>
          {words.length < 6 ? (
            <p className="card">Not enough words.</p>
          ) : game === 'match' ? (
            <Match key={unitId} words={words} win={win} />
          ) : game === 'meaning' ? (
            <Meaning key={unitId} words={words} win={win} />
          ) : game === 'spell' ? (
            <Spell key={unitId} words={words} win={win} />
          ) : (
            <Scramble key={unitId} words={words} win={win} />
          )}
        </div>
      )}
    </div>
  )
}

/* ---------- 1) Match ---------- */
function Match({ words, win }) {
  const [round, setRound] = useState(0)
  const set = useMemo(() => shuffle(words).slice(0, 6), [words, round])
  const left = useMemo(() => shuffle(set), [set])
  const right = useMemo(() => shuffle(set), [set])
  const [pickL, setPickL] = useState(null)
  const [done, setDone] = useState([])
  const [bad, setBad] = useState(null)
  const [moves, setMoves] = useState(0)

  const tryPair = (r) => {
    if (!pickL) return
    setMoves((m) => m + 1)
    if (pickL.w === r.w) {
      setDone((d) => [...d, r.w])
      say(r.w)
      setPickL(null)
      if (done.length + 1 === set.length) win(10)
    } else {
      setBad(r.w)
      setTimeout(() => setBad(null), 500)
    }
  }
  const finished = done.length === set.length

  return (
    <div className="card">
      <p className="muted">Tap an English word, then tap its Arabic meaning.</p>
      <div className="match">
        <div className="match-col">
          {left.map((w) => (
            <button
              key={w.w}
              className={`m-tile ${done.includes(w.w) ? 'gone' : ''} ${pickL?.w === w.w ? 'sel' : ''}`}
              disabled={done.includes(w.w)}
              onClick={() => {
                setPickL(w)
                say(w.w)
              }}
            >
              {w.w}
            </button>
          ))}
        </div>
        <div className="match-col">
          {right.map((w) => (
            <button
              key={w.w}
              className={`m-tile ar keep ${done.includes(w.w) ? 'gone' : ''} ${bad === w.w ? 'shake' : ''}`}
              disabled={done.includes(w.w)}
              onClick={() => tryPair(w)}
            >
              {w.ar}
            </button>
          ))}
        </div>
      </div>
      {finished && (
        <div className="game-win pop-in">
          <Confetti n={40} />
          <h3>🎉 Well done! You finished in {moves} tries. +10 ⭐</h3>
          <button
            className="btn primary"
            onClick={() => {
              setDone([])
              setMoves(0)
              setRound((r) => r + 1)
            }}
          >
            New round ▶
          </button>
        </div>
      )}
    </div>
  )
}

/* ---------- 2) Meaning race ---------- */
const LIVES = 3
function Meaning({ words, win }) {
  const [state, setState] = useState('ready') // ready | play | end
  const [time, setTime] = useState(60)
  const [right, setRight] = useState(0)
  const [wrongList, setWrongList] = useState([])
  const [q, setQ] = useState(null)
  const [fb, setFb] = useState(null)
  const [why, setWhy] = useState('')
  const rightRef = useRef(0)

  const next = () => {
    const w = words[Math.floor(Math.random() * words.length)]
    const others = shuffle(words.filter((x) => x.ar !== w.ar)).slice(0, 3)
    setQ({ w, opts: shuffle([w, ...others]) })
  }
  const end = (reason) => {
    setWhy(reason)
    setState('end')
    win(rightRef.current)
  }
  useEffect(() => {
    if (state !== 'play') return
    const t = setInterval(() => setTime((s) => s - 1), 1000)
    return () => clearInterval(t)
  }, [state])
  useEffect(() => {
    if (state === 'play' && time <= 0) end('time')
  }, [time, state]) // eslint-disable-line react-hooks/exhaustive-deps

  if (state === 'ready')
    return (
      <div className="card center">
        <p>⏱️ You have <b>60 seconds</b> and <b>❤️ 3 hearts</b>.</p>
        <p>Each right answer = 1 ⭐. Each wrong answer loses a heart 💔. Lose all 3 and the game ends.</p>
        <button
          className="btn primary big"
          onClick={() => {
            setRight(0)
            rightRef.current = 0
            setWrongList([])
            setTime(60)
            next()
            setState('play')
          }}
        >
          ▶ Start
        </button>
      </div>
    )
  if (state === 'end')
    return (
      <div className="card center game-win pop-in">
        {right >= 10 && wrongList.length === 0 && <Confetti n={50} />}
        <h3>{why === 'time' ? '⏰ Time is up!' : '💔 No hearts left!'}</h3>
        <div className="score-pair">
          <span className="ok">✓ Right: {right}</span>
          <span className="no">✗ Wrong: {wrongList.length}</span>
          <span>⭐ +{right}</span>
        </div>
        {wrongList.length > 0 && (
          <div className="review-words">
            <p>Review these words 👇</p>
            {wrongList.map((w, i) => (
              <div key={i} className="rw">
                <b>{w.w}</b> = <span className="ar keep">{w.ar}</span> <Speak text={w.w} small />
              </div>
            ))}
          </div>
        )}
        <button className="btn primary" onClick={() => setState('ready')}>Play again 🔁</button>
      </div>
    )

  const lives = LIVES - wrongList.length
  return (
    <div className="card">
      <div className="race-top">
        <span className={`timer ${time <= 10 ? 'low' : ''}`}>⏱️ {time}</span>
        <div className="pbar"><div style={{ width: (time / 60) * 100 + '%' }} /></div>
        <span className="hearts">{'❤️'.repeat(Math.max(0, lives))}{'🤍'.repeat(LIVES - Math.max(0, lives))}</span>
        <span className="race-score">✓ {right}</span>
      </div>
      <div className="race-word pop-in" key={q.w.w + right + wrongList.length}>
        {q.w.w} <Speak text={q.w.w} small />
      </div>
      {/* new buttons for every question, so no box stays highlighted from the last tap */}
      <div className="opts" key={q.w.w + right + wrongList.length}>
        {q.opts.map((o) => (
          <button
            key={o.w}
            className={`opt ar keep ${fb && o.w === q.w.w ? 'right' : ''} ${fb === o.w && o.w !== q.w.w ? 'wrong' : ''}`}
            disabled={!!fb}
            onClick={(e) => {
              e.currentTarget.blur()
              setFb(o.w)
              const ok = o.w === q.w.w
              let newWrong = wrongList
              if (ok) {
                rightRef.current += 1
                setRight((s) => s + 1)
              } else {
                newWrong = [...wrongList, q.w]
                setWrongList(newWrong)
              }
              setTimeout(() => {
                setFb(null)
                if (newWrong.length >= LIVES) end('lives')
                else next()
              }, ok ? 350 : 1100)
            }}
          >
            {o.ar}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ---------- 3) Listen & spell ---------- */
const ROUND = 10
function RoundEnd({ score, total, label, onAgain }) {
  return (
    <div className="card center game-win pop-in">
      {score >= total * 0.8 && <Confetti n={50} />}
      <h3>🏁 Round finished!</h3>
      <div className="score-pair">
        <span className="ok">✓ {score} / {total}</span>
        <span>{label}</span>
      </div>
      <button className="btn primary" onClick={onAgain}>New round (10 words) 🔁</button>
    </div>
  )
}

function Spell({ words, win }) {
  const pool = useMemo(() => words.filter((w) => /^[a-z]{3,12}$/i.test(w.w)), [words])
  const pickSet = () => shuffle(pool).slice(0, ROUND)
  const [set, setSet] = useState(pickSet)
  const [k, setK] = useState(0)
  const [val, setVal] = useState('')
  const [res, setRes] = useState(null)
  const [hints, setHints] = useState(1)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const w = set[k]

  if (!w && !finished) return <p className="card">Not enough words.</p>
  if (finished)
    return (
      <RoundEnd
        score={score}
        total={set.length}
        label={`⭐ +${score * 3}`}
        onAgain={() => {
          setSet(pickSet())
          setK(0)
          setScore(0)
          setVal('')
          setRes(null)
          setHints(1)
          setFinished(false)
        }}
      />
    )

  const next = () => {
    if (k + 1 >= set.length) return setFinished(true)
    setK(k + 1)
    setVal('')
    setRes(null)
    setHints(1)
    setTimeout(() => say(set[k + 1].w), 200)
  }
  const check = () => {
    const ok = val.trim().toLowerCase() === w.w.toLowerCase()
    setRes(ok ? 'ok' : 'no')
    if (ok) {
      win(3)
      setScore((s) => s + 1)
    }
  }

  return (
    <div className="card center spell">
      <div className="round-info">
        <span>Word <b>{k + 1}</b> of <b>{set.length}</b></span>
        <div className="pbar"><div style={{ width: ((k + (res ? 1 : 0)) / set.length) * 100 + '%' }} /></div>
        <span className="race-score">✓ {score}</span>
      </div>
      <p className="muted small">Listen 🔊 and type the word in English. The meaning is below if you need it.</p>
      <button className="big-speak" onClick={() => say(w.w)} title="Listen">🔊</button>
      <p className="ar keep big-ar">{w.ar}</p>
      <div className="letters-hint">
        {w.w.split('').map((c, i) => (
          <span key={i} className="lh">{i < hints || res ? c : '_'}</span>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          res ? next() : check()
        }}
      >
        <input
          className={`spell-in ${res || ''}`}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder="Type the word…"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck="false"
          autoFocus
          disabled={!!res}
        />
        <div className="row-btns center">
          {!res && (
            <button type="button" className="btn" onClick={() => setHints((h) => Math.min(w.w.length, h + 1))}>
              💡 One more letter
            </button>
          )}
          <button className="btn primary" type="submit">{res ? (k + 1 >= set.length ? 'Result 🏁' : 'Next ▶') : 'Check ✓'}</button>
        </div>
      </form>
      {res === 'ok' && <p className="feedback ok pop-in">✓ Well done! +3 ⭐</p>}
      {res === 'no' && <p className="feedback no pop-in">✗ The answer: <b>{w.w}</b></p>}
    </div>
  )
}

/* ---------- 4) Unscramble ---------- */
function Scramble({ words, win }) {
  const pool = useMemo(() => words.filter((w) => /^[a-z]{4,10}$/i.test(w.w)), [words])
  const make = (w) => {
    let letters = shuffle(w.w.toLowerCase().split('').map((c, i) => ({ c, i })))
    if (letters.map((x) => x.c).join('') === w.w.toLowerCase()) letters = letters.reverse()
    return { w, letters }
  }
  const pickSet = () => shuffle(pool).slice(0, ROUND)
  const [set, setSet] = useState(pickSet)
  const [k, setK] = useState(0)
  const [s, setS] = useState(() => make(set[0]))
  const [used, setUsed] = useState([])
  const [score, setScore] = useState(0)
  const [skipped, setSkipped] = useState(false)
  const [finished, setFinished] = useState(false)
  const answer = used.map((i) => s.letters.find((x) => x.i === i).c).join('')
  const ok = answer === s.w.w.toLowerCase()
  const full = used.length === s.letters.length

  useEffect(() => {
    if (ok && !skipped) {
      win(4)
      setScore((x) => x + 1)
      say(s.w.w)
    }
  }, [ok]) // eslint-disable-line react-hooks/exhaustive-deps

  const next = () => {
    if (k + 1 >= set.length) return setFinished(true)
    setK(k + 1)
    setS(make(set[k + 1]))
    setUsed([])
    setSkipped(false)
  }

  if (finished)
    return (
      <RoundEnd
        score={score}
        total={set.length}
        label={`⭐ +${score * 4}`}
        onAgain={() => {
          const ns = pickSet()
          setSet(ns)
          setK(0)
          setS(make(ns[0]))
          setUsed([])
          setScore(0)
          setSkipped(false)
          setFinished(false)
        }}
      />
    )

  return (
    <div className="card center">
      <div className="round-info">
        <span>Word <b>{k + 1}</b> of <b>{set.length}</b></span>
        <div className="pbar"><div style={{ width: (k / set.length) * 100 + '%' }} /></div>
        <span className="race-score">✓ {score}</span>
      </div>
      <p className="ar keep big-ar">{s.w.ar}</p>
      <div className={`answer-row ${full ? (ok ? 'ok' : 'no shake') : ''}`}>
        {s.letters.map((_, j) => (
          <span key={j} className="slot" onClick={() => !ok && j < used.length && setUsed(used.slice(0, j))}>
            {answer[j] || ''}
          </span>
        ))}
      </div>
      <div className="letter-row">
        {s.letters.map((x) => (
          <button key={x.i} className="letter" disabled={used.includes(x.i) || ok} onClick={() => setUsed([...used, x.i])}>
            {x.c}
          </button>
        ))}
      </div>
      <div className="row-btns center">
        <button className="btn" onClick={() => setUsed(used.slice(0, -1))} disabled={ok || !used.length}>⌫ Delete last letter</button>
        <button className="btn" onClick={() => setUsed([])} disabled={ok || !used.length}>↺ Clear all</button>
        {!ok && (
          <button
            className="btn"
            onClick={() => {
              setSkipped(true)
              // show the right answer
              const order = []
              const left = [...s.letters]
              s.w.w.toLowerCase().split('').forEach((c) => {
                const p = left.findIndex((x) => x.c === c)
                order.push(left[p].i)
                left.splice(p, 1)
              })
              setUsed(order)
            }}
          >
            👀 Show answer
          </button>
        )}
        {ok && <button className="btn primary" onClick={next}>{k + 1 >= set.length ? 'Result 🏁' : 'Next ▶'}</button>}
      </div>
      {ok && !skipped && <p className="feedback ok pop-in">✓ {s.w.w} — well done! +4 ⭐</p>}
      {ok && skipped && <p className="feedback no pop-in">The word is <b>{s.w.w}</b>. Try to remember it 👍</p>}
      {full && !ok && <p className="feedback no">Try another order 🤔 Use ⌫ to delete the last letter.</p>}
    </div>
  )
}
