import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { stop as stopAll, getRate } from '../speech.js'

/* Interactive grammar "video": a step-by-step lesson on a chalkboard.
   It explains the rule, shows HOW to pick the right answer (find the clue word → remove wrong
   choices → put the right one in the blank), then pauses and lets the student try. */

const BLANK = /_{2,}|\.{4,}|…{2,}/

function clueWords(g) {
  const out = new Set()
  ;(g.signals || []).forEach((s) => {
    const w = Array.isArray(s) ? s[0] : s.w
    String(w)
      .replace(/…|\.\.\.|\?|\+/g, ' ')
      .split(/[\/,]| or /)
      .map((x) => x.trim().toLowerCase())
      .filter((x) => x.length >= 2 && !/^(be|a|an|the|self)$/.test(x))
      .forEach((x) => out.add(x.replace(/-$/, '')))
  })
  ;['while', 'when', 'if', 'unless', 'than', 'ever', 'never', 'already', 'just', 'yet', 'since', 'for', 'yesterday', 'ago', 'last', 'used to', 'by', 'how long', 'before', 'after', 'who', 'which', 'where', 'much', 'many'].forEach((w) => out.add(w))
  return [...out]
}

function findClues(sentence, clues) {
  const s = ' ' + sentence.toLowerCase().replace(/[.,!?;:"“”]/g, ' ') + ' '
  return clues.filter((c) => s.includes(' ' + c + ' ') || (c.endsWith('self') && /self\b|selves\b/.test(s))).slice(0, 2)
}

function buildScenes(g) {
  const mcq = (g.mcq || []).map((m) => (Array.isArray(m) ? { q: m[0], options: m[1], answer: m[2], why: m[3] } : m))
  const clues = clueWords(g)
  const sig = (g.signals || []).map((s) => (Array.isArray(s) ? { w: s[0], ar: s[1] } : s))
  const scenes = []
  scenes.push({ id: 'title', name: 'البداية', beats: [{ cap: `هنفهم مع بعض قاعدة: ${g.titleAr}. وفي الآخر هتحل بنفسك.` }] })
  if (g.intro && g.intro.length)
    scenes.push({ id: 'idea', name: 'الفكرة', beats: g.intro.slice(0, 3).map((t, i) => ({ cap: t, show: i + 1 })) })
  if (sig.length)
    scenes.push({ id: 'signals', name: 'الكلمات الدالة', beats: [{ cap: 'أول حاجة: الكلمات دي لو شفتها في السؤال، هي اللي بتقولك تستخدم القاعدة دي.', show: sig.length }] })
  const form = (g.forms || [])[0]
  if (form)
    scenes.push({
      id: 'form',
      name: 'التكوين',
      form,
      beats: form.rows.slice(0, 4).map((r, i) => ({ cap: i === 0 ? 'ده شكل الجملة. خليك فاكر الترتيب ده:' : 'وكمان:', show: i + 1, say: r.join(' ').replace(/[^\x00-\x7F]+/g, ' ') })),
    })
  mcq.slice(0, 2).forEach((m, k) => {
    const cl = findClues(m.q, clues)
    const wrong = m.options.map((_, i) => i).filter((i) => i !== m.answer)
    scenes.push({
      id: 'worked' + k,
      name: k === 0 ? 'شوف إزاي بنحل' : 'مثال تاني',
      kind: 'worked',
      m,
      cl,
      beats: [
        { cap: 'اقرأ الجملة كويس الأول، وشوف الاختيارات.', step: 0, say: m.q.replace(BLANK, 'blank') },
        { cap: cl.length ? `دوّر على الكلمة الدالة… لقيناها: «${cl.join(' / ')}» — دي المفتاح.` : 'مفيش كلمة دالة واضحة، فنركز على معنى الجملة والفاعل.', step: 1 },
        ...wrong.map((i, j) => ({ cap: j === 0 ? `نشيل الاختيارات الغلط: «${m.options[i]}» مش مناسبة هنا.` : `و«${m.options[i]}» كمان غلط.`, step: 2, out: wrong.slice(0, j + 1) })),
        { cap: `يبقى الإجابة الصح: «${m.options[m.answer]}». ${m.why || ''}`, step: 3, out: wrong, say: m.q.replace(BLANK, m.options[m.answer]) },
      ],
    })
  })
  mcq.slice(2, 5).forEach((m, k) => {
    scenes.push({ id: 'ask' + k, name: k === 0 ? 'دورك!' : `سؤال ${k + 1}`, kind: 'ask', m, cl: findClues(m.q, clues), beats: [{ cap: 'دورك! اختار الإجابة الصح. لو غلطت هساعدك.', ask: true, say: m.q.replace(BLANK, 'blank') }] })
  })
  const mis = (g.mistakes || []).slice(0, 2)
  if (mis.length)
    scenes.push({
      id: 'mistakes',
      name: 'انتبه!',
      beats: mis.flatMap((x, i) => [
        { cap: 'غلطة مشهورة… الجملة دي غلط:', show: i * 2 + 1 },
        { cap: `والصح كده: ${x.why || ''}`, show: i * 2 + 2, say: x.right },
      ]),
      mis,
    })
  scenes.push({
    id: 'sum',
    name: 'الخلاصة',
    beats: [{ cap: (g.tricks && g.tricks[0]) || 'راجع الخطوات دي قبل ما تحل أي سؤال.', show: 1 }],
    steps: (g.steps || []).slice(0, 4),
  })
  return scenes
}

// ---- narration (Arabic caption + English sentence) ----
function voiceFor(lang) {
  if (!('speechSynthesis' in window)) return null
  const vs = window.speechSynthesis.getVoices()
  return vs.find((v) => v.lang.toLowerCase().startsWith(lang)) || null
}
function speakParts(parts, onDone) {
  if (!('speechSynthesis' in window)) return onDone && setTimeout(onDone, 2500)
  window.speechSynthesis.cancel()
  const list = parts.filter((p) => p.text && voiceFor(p.lang))
  if (!list.length) return null
  let i = 0
  const next = () => {
    if (i >= list.length) return onDone && onDone()
    const p = list[i++]
    const u = new SpeechSynthesisUtterance(p.text)
    u.voice = voiceFor(p.lang)
    u.lang = u.voice.lang
    u.rate = p.lang === 'en' ? getRate() : 1
    u.onend = next
    u.onerror = next
    window.speechSynthesis.speak(u)
  }
  next()
  return true
}

export default function GrammarVideo({ g, onClose }) {
  const scenes = useMemo(() => buildScenes(g), [g])
  const [si, setSi] = useState(0)
  const [bi, setBi] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [voice, setVoice] = useState(true)
  const [picked, setPicked] = useState({})
  const [score, setScore] = useState(0)
  const timer = useRef(null)
  const scene = scenes[si]
  const beat = scene.beats[Math.min(bi, scene.beats.length - 1)]
  const isLast = si === scenes.length - 1 && bi >= scene.beats.length - 1

  const next = () => {
    if (bi < scene.beats.length - 1) setBi(bi + 1)
    else if (si < scenes.length - 1) {
      setSi(si + 1)
      setBi(0)
    } else setPlaying(false)
  }
  const prev = () => {
    if (bi > 0) setBi(bi - 1)
    else if (si > 0) {
      setSi(si - 1)
      setBi(0)
    }
  }
  const goScene = (k) => {
    setSi(k)
    setBi(0)
  }

  // play each beat: narrate, then move on (interactive beats wait for the student)
  useEffect(() => {
    clearTimeout(timer.current)
    const askDone = beat.ask && picked[scene.id] && picked[scene.id].ok
    if (beat.ask && askDone) {
      if (playing) timer.current = setTimeout(next, 3200)
      return () => clearTimeout(timer.current)
    }
    const parts = voice ? [{ text: beat.cap, lang: 'ar' }, { text: beat.say, lang: 'en' }] : []
    let spoken = false
    const advance = () => {
      if (!playing) return
      if (beat.ask && !askDone) return
      timer.current = setTimeout(next, 700)
    }
    if (voice) spoken = speakParts(parts, advance)
    if (!spoken && playing && (!beat.ask || askDone)) {
      const ms = Math.max(2600, beat.cap.length * 70)
      timer.current = setTimeout(next, ms)
    }
    return () => clearTimeout(timer.current)
  }, [si, bi, playing, voice, picked]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    document.body.classList.add('gv-open')
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('gv-open')
      document.removeEventListener('keydown', onKey)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => {
    clearTimeout(timer.current)
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    stopAll()
  }, [])

  const total = scenes.reduce((n, s) => n + s.beats.length, 0)
  const done = scenes.slice(0, si).reduce((n, s) => n + s.beats.length, 0) + bi + 1

  const answer = (m, i) => {
    const prevPick = picked[scene.id]
    if (prevPick && prevPick.ok) return
    const ok = i === m.answer
    setPicked({ ...picked, [scene.id]: { i, ok, tries: (prevPick ? prevPick.tries : 0) + 1 } })
    if (ok && !(prevPick && prevPick.tries)) setScore((s) => s + 1)
    if (ok) speakParts([{ text: m.q.replace(BLANK, m.options[m.answer]), lang: 'en' }])
  }

  return createPortal(
    <div className="gv-wrap" role="dialog" aria-label="Interactive grammar lesson">
      <div className="gv">
        <div className="gv-top">
          <span className="gv-chip">▶ {scene.name}</span>
          <b className="gv-title">{g.title}</b>
          <button className="gv-x" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="gv-progress" aria-hidden="true">
          <div style={{ width: (done / total) * 100 + '%' }} />
        </div>

        <div className="gv-stage" key={scene.id}>
          <Stage scene={scene} beat={beat} bi={bi} g={g} picked={picked[scene.id]} onAnswer={answer} score={score} />
        </div>

        <div className="gv-caption ar keep" key={si + '-' + bi}>
          {beat.cap}
        </div>

        <div className="gv-controls">
          <button className="gv-btn" onClick={prev} disabled={si === 0 && bi === 0} aria-label="Back">⏮</button>
          <button className="gv-btn big" onClick={() => (isLast && !playing ? (goScene(0), setPlaying(true)) : setPlaying(!playing))} aria-label={playing ? 'Pause' : 'Play'}>
            {isLast && !playing ? '↺' : playing ? '⏸' : '▶'}
          </button>
          <button className="gv-btn" onClick={next} disabled={isLast} aria-label="Next">⏭</button>
          <button className={`gv-btn ${voice ? 'on' : ''}`} onClick={() => setVoice(!voice)} title="الصوت">
            {voice ? '🔊' : '🔇'}
          </button>
          <div className="gv-scenes">
            {scenes.map((s, k) => (
              <button key={s.id} className={`gv-dot ${k === si ? 'cur' : ''} ${k < si ? 'seen' : ''}`} onClick={() => goScene(k)} title={s.name}>
                <span className="ar keep">{s.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}

function Sentence({ q, fill, clues = [], showClues }) {
  const parts = q.split(BLANK)
  const mark = (t) => {
    if (!showClues || !clues.length) return t
    const re = new RegExp('\\b(' + clues.map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b', 'gi')
    return t.split(re).map((x, i) => (i % 2 ? <mark key={i} className="gv-clue">{x}</mark> : x))
  }
  return (
    <p className="gv-sentence">
      {mark(parts[0])}
      <span className={`gv-blank ${fill ? 'filled' : ''}`}>{fill || '______'}</span>
      {parts.slice(1).join('______') && mark(parts.slice(1).join('______'))}
    </p>
  )
}

function Stage({ scene, beat, g, picked, onAnswer, score }) {
  if (scene.id === 'title')
    return (
      <div className="gv-center">
        <div className="gv-big">{g.title}</div>
        <div className="gv-big-ar ar keep">{g.titleAr}</div>
      </div>
    )
  if (scene.id === 'idea')
    return (
      <ul className="gv-lines ar keep">
        {g.intro.slice(0, beat.show).map((t, i) => (
          <li key={i} className="gv-in">{t}</li>
        ))}
      </ul>
    )
  if (scene.id === 'signals')
    return (
      <div className="gv-signals">
        {(g.signals || []).map((s, i) => {
          const x = Array.isArray(s) ? { w: s[0], ar: s[1] } : s
          return (
            <div key={i} className="gv-sig gv-in" style={{ animationDelay: i * 0.35 + 's' }}>
              <b>{x.w}</b>
              <span className="ar keep">{x.ar}</span>
            </div>
          )
        })}
      </div>
    )
  if (scene.id === 'form')
    return (
      <div className="gv-form">
        {scene.form.head && (
          <div className="gv-row head">
            {scene.form.head.map((h, i) => (
              <span key={i}>{h}</span>
            ))}
          </div>
        )}
        {scene.form.rows.slice(0, beat.show).map((r, i) => (
          <div key={i} className="gv-row gv-in">
            {r.map((c, j) => (
              <span key={j} dir="auto">{c}</span>
            ))}
          </div>
        ))}
      </div>
    )
  if (scene.kind === 'worked') {
    const { m, cl } = scene
    return (
      <div className="gv-q">
        <Sentence q={m.q} clues={cl} showClues={beat.step >= 1} fill={beat.step >= 3 ? m.options[m.answer] : null} />
        <div className="gv-opts">
          {m.options.map((o, i) => (
            <span key={i} className={`gv-opt ${beat.out && beat.out.includes(i) ? 'out' : ''} ${beat.step >= 3 && i === m.answer ? 'win' : ''}`}>
              {String.fromCharCode(97 + i)}) {o}
            </span>
          ))}
        </div>
        <div className="gv-steps ar keep">
          {['اقرأ', 'الكلمة الدالة', 'شيل الغلط', 'الإجابة'].map((t, i) => (
            <span key={i} className={beat.step >= i ? 'on' : ''}>{i + 1}. {t}</span>
          ))}
        </div>
      </div>
    )
  }
  if (scene.kind === 'ask') {
    const { m, cl } = scene
    const ok = picked && picked.ok
    const wrongNow = picked && !picked.ok
    return (
      <div className="gv-q">
        <Sentence q={m.q} clues={cl} showClues={wrongNow || ok} fill={ok ? m.options[m.answer] : null} />
        <div className="gv-opts ask">
          {m.options.map((o, i) => (
            <button
              key={i}
              className={`gv-opt btnlike ${ok && i === m.answer ? 'win' : ''} ${wrongNow && picked.i === i ? 'bad' : ''}`}
              onClick={() => onAnswer(m, i)}
              disabled={ok}
            >
              {String.fromCharCode(97 + i)}) {o}
            </button>
          ))}
        </div>
        {wrongNow && (
          <p className="gv-hint ar keep">
            🤔 مش دي. {cl.length ? `بص على الكلمة الملوّنة «${cl.join(' / ')}» وفكّر تاني.` : 'اقرأ الجملة تاني وفكّر في المعنى.'} {picked.tries >= 2 && m.why ? '💡 ' + m.why : g.steps && g.steps[1] ? '💡 ' + g.steps[1] : ''}
          </p>
        )}
        {ok && (
          <p className="gv-good ar keep">
            ✓ برافو! {m.why || ''} <span className="gv-score">⭐ {score}</span>
          </p>
        )}
      </div>
    )
  }
  if (scene.id === 'mistakes')
    return (
      <div className="gv-mis">
        {scene.mis.map((x, i) => (
          <div key={i} className="gv-mis-item">
            {beat.show >= i * 2 + 1 && <p className="gv-wrong gv-in">✗ {x.wrong}</p>}
            {beat.show >= i * 2 + 2 && <p className="gv-right gv-in">✓ {x.right}</p>}
          </div>
        ))}
      </div>
    )
  if (scene.id === 'sum')
    return (
      <div>
        <ol className="gv-lines ar keep">
          {scene.steps.map((t, i) => (
            <li key={i} className="gv-in" style={{ animationDelay: i * 0.3 + 's' }}>{t}</li>
          ))}
        </ol>
        <p className="gv-good ar keep">🏁 خلصت الشرح! جاوبت صح من أول مرة على {score} من 3.</p>
      </div>
    )
  return null
}
