import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { units } from './data/index.js'
import Home from './components/Home.jsx'
import UnitPage from './components/UnitPage.jsx'
import GrammarIndex from './components/GrammarIndex.jsx'
import FinalExam from './components/FinalExam.jsx'
import Games from './components/Games.jsx'
import MyWords from './components/MyWords.jsx'
import UnitsIndex from './components/UnitsIndex.jsx'
import TapTranslate from './components/TapTranslate.jsx'
import ScrollButtons from './components/ScrollButtons.jsx'
import { getRate, setRate, stop, isSpeaking, RATES, getVoiceOptions, getVoiceId, setVoiceId, subscribe, toggle as speakText } from './speech.js'
import { markActive, setLastPlace } from './components/progress.js'

function parseHash() {
  return window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)
}

export function go(path) {
  window.location.hash = '#/' + path
}

// remember the scroll position of every page (for "back to the same place")
const POS_KEY = 'pp4-scroll'
function readPos() {
  try {
    return JSON.parse(sessionStorage.getItem(POS_KEY) || '{}')
  } catch {
    return {}
  }
}
function savePos(hash, y) {
  try {
    const p = readPos()
    p[hash || '#/'] = Math.round(y)
    sessionStorage.setItem(POS_KEY, JSON.stringify(p))
  } catch {
    /* ignore */
  }
}

function usePref(key, def) {
  const [v, setV] = useState(() => {
    try {
      const s = localStorage.getItem(key)
      return s === null ? def : s === 'on'
    } catch {
      return def
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, v ? 'on' : 'off')
    } catch {
      /* ignore */
    }
  }, [key, v])
  return [v, setV]
}

export const STORY_URL = 'https://pygmalion-lemon.vercel.app/'

const NAV = [
  { id: '', icon: '🏠', en: 'Home', short: 'Home' },
  { id: 'units', icon: '📚', en: 'Units', short: 'Units' },
  { id: 'grammar', icon: '🧩', en: 'Grammar', short: 'Grammar' },
  { id: 'games', icon: '🎮', en: 'Games', short: 'Games' },
  { id: 'words', icon: '⭐', en: 'Saved words', short: 'Words' },
  { id: 'exam', icon: '🏆', en: 'Final Test', short: 'Test' },
]

export default function App() {
  const [route, setRoute] = useState(parseHash())
  const [rate, setR] = useState(getRate())
  const [showAr, setShowAr] = usePref('pp4-ar', true)
  const [voices, setVoices] = useState(getVoiceOptions())
  const [voice, setVoice] = useState(getVoiceId())
  const [dark, setDark] = useState(() => {
    try {
      const t = localStorage.getItem('pp4-theme')
      if (t) return t === 'dark'
    } catch {
      /* ignore */
    }
    return document.documentElement.classList.contains('dark')
  })
  const barRef = useRef(null)
  const [menu, setMenu] = useState(false)
  const [tap, setTap] = usePref('pp4-tap', true)
  const [hint, setHint] = useState(() => {
    try {
      return !localStorage.getItem('pp4-tap-hint')
    } catch {
      return false
    }
  })
  const curHash = useRef(window.location.hash || '#/')

  useEffect(() => {
    markActive()
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    let t = null
    const onScroll = () => {
      clearTimeout(t)
      t = setTimeout(() => savePos(curHash.current, window.scrollY), 120)
    }
    const onHash = () => {
      savePos(curHash.current, window.scrollY)
      curHash.current = window.location.hash || '#/'
      stop()
      setMenu(false)
      setRoute(parseHash())
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('hashchange', onHash)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  // after a page change: go back to where the student was on that page (or the top)
  useLayoutEffect(() => {
    const y = readPos()[curHash.current] || 0
    window.scrollTo(0, y)
    // content can grow after the first paint → try once more
    const t = setTimeout(() => window.scrollTo(0, y), 60)
    if (route[0] === 'unit') {
      const u = units.find((x) => String(x.id) === route[1])
      if (u) setLastPlace(curHash.current, `Unit ${u.id} · ${u.title}`)
    }
    return () => clearTimeout(t)
  }, [route])

  useEffect(() => {
    document.body.classList.toggle('hide-ar', !showAr)
  }, [showAr])

  // dark mode
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('pp4-theme', dark ? 'dark' : 'light')
    } catch {
      /* ignore */
    }
  }, [dark])

  // voices load late in some browsers
  useEffect(() => subscribe(() => setVoices(getVoiceOptions())), [])

  // keep sticky things under the header whatever its height
  useEffect(() => {
    const el = barRef.current
    if (!el || !window.ResizeObserver) return
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty('--bar-h', el.offsetHeight + 'px'))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const changeRate = (r) => {
    const playing = isSpeaking()
    setRate(r)
    setR(r)
    // let the student hear the new speed right away
    if (!playing) speakText('speed-test', 'This is how fast I will read. One, two, three, four, five.')
  }

  let page
  if (route[0] === 'unit') {
    const unit = units.find((u) => String(u.id) === route[1])
    page = unit ? <UnitPage unit={unit} tab={route[2]} focus={route[3]} /> : <Home />
  } else if (route[0] === 'grammar') page = <GrammarIndex />
  else if (route[0] === 'exam') page = <FinalExam />
  else if (route[0] === 'games') page = <Games game={route[1]} />
  else if (route[0] === 'words') page = <MyWords />
  else if (route[0] === 'units') page = <UnitsIndex />
  else page = <Home />

  const active = (id) => (route[0] || '') === id || (id === 'units' && route[0] === 'unit')
  // a menu link always opens its page at the top (and tapping the page you are on scrolls up)
  const navClick = (id) => {
    const h = '#/' + id
    savePos(h, 0)
    if ((window.location.hash || '#/') === h || (id === '' && !window.location.hash)) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app">
      <header className="topbar" ref={barRef}>
        <a className="brand" href="#/" onClick={() => navClick('')}>
          <img className="brand-logo-img" src="./logo.svg" alt="" width="40" height="40" />
          <span className="brand-text">
            <strong>Primary Path 4</strong>
            <small>Cambridge</small>
          </span>
        </a>
        <nav className="topnav">
          {NAV.map((n) => (
            <a key={n.id} href={'#/' + n.id} className={active(n.id) ? 'active' : ''} onClick={() => navClick(n.id)}>
              {n.en}
            </a>
          ))}
          <a href={STORY_URL} target="_blank" rel="noopener" className="story-link" title="Pygmalion – the story website">
            Story ↗
          </a>
        </nav>
        <button
          className={`settings-btn ${menu ? 'on' : ''}`}
          onClick={() => setMenu((m) => !m)}
          aria-expanded={menu}
          aria-label="Settings"
        >
          <span aria-hidden="true">⚙️</span>
          <span className="settings-lbl">Settings</span>
        </button>

      </header>
        {menu && (
          <>
            <div className="sheet-backdrop" onClick={() => setMenu(false)} />
            <div className="settings-sheet" role="dialog" aria-label="Settings">
              <div className="sheet-head">
                <b>Settings</b>
                <button className="tt-x" onClick={() => setMenu(false)} aria-label="Close">✕</button>
              </div>

              <div className="set-block">
                <div className="set-label">🔊 Reading speed</div>
                <div className="seg wide" role="group" aria-label="Audio speed">
                  {RATES.map((r) => (
                    <button key={r.v} className={rate === r.v ? 'on' : ''} onClick={() => changeRate(r.v)}>
                      {r.en}
                    </button>
                  ))}
                </div>
              </div>

              <div className="set-block">
                <div className="set-label">🎙️ Voice</div>
                <div className="voice-list">
                  {voices.length === 0 && <p className="muted small">Loading voices… If none appear, use Chrome or Edge.</p>}
                  {voices.map((v) => (
                    <button
                      key={v.id}
                      className={`voice-opt ${voice === v.id ? 'on' : ''}`}
                      onClick={() => {
                        setVoiceId(v.id)
                        setVoice(v.id)
                        speakText('voice-test', 'Hello! Let\'s study English together.')
                      }}
                    >
                      <span>{v.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="set-block toggles">
                <label className="switch-row">
                  <span>👆 Tap a word to translate it</span>
                  <input type="checkbox" checked={tap} onChange={() => setTap((x) => !x)} />
                  <i className="switch" />
                </label>
                <label className="switch-row">
                  <span>🇪🇬 Show Arabic translations</span>
                  <input type="checkbox" checked={showAr} onChange={() => setShowAr((x) => !x)} />
                  <i className="switch" />
                </label>
                <label className="switch-row">
                  <span>🌙 Dark mode</span>
                  <input type="checkbox" checked={dark} onChange={() => setDark((x) => !x)} />
                  <i className="switch" />
                </label>
              </div>
            </div>
          </>
        )}

      {hint && tap && (
        <div className="tap-hint pop-in">
          <span>💡 Tap any English word to see its meaning and hear it.</span>
          <button
            className="btn sm"
            onClick={() => {
              setHint(false)
              try {
                localStorage.setItem('pp4-tap-hint', '1')
              } catch {
                /* ignore */
              }
            }}
          >
            Got it 👍
          </button>
        </div>
      )}

      <main className="main" key={route.slice(0, 2).join('/')}>
        <div className="page-in">{page}</div>
      </main>

      <footer className="footer">
        <p>Cambridge Primary Path 4 — Vocabulary · Reading · Grammar · Phonics · Writing · Practice · Games</p>
      </footer>

      <nav className="bottomnav">
        {NAV.map((n) => (
          <a key={n.id} href={'#/' + n.id} className={active(n.id) ? 'active' : ''} onClick={() => navClick(n.id)}>
            <span className="bn-ic">{n.icon}</span>
            <span className="bn-t">{n.short}</span>
          </a>
        ))}
      </nav>

      <ScrollButtons />
      <TapTranslate enabled={tap} />
    </div>
  )
}
