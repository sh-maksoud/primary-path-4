import { useEffect, useRef, useState } from 'react'
import { lookupPhrase } from '../dict.js'
import Speak from './Speak.jsx'
import { addLearned, isLearned } from './progress.js'
import { translateOnline } from '../onlineTranslate.js'

// Tap / click any English word anywhere on the site → its Arabic meaning pops up.
const IGNORE =
  'button, a, input, textarea, select, label, summary, .opt, .flash, .no-tr, .tt-pop, .speak, .chip, .tab, .game, .topbar, .bottomnav'

function caretAt(x, y) {
  if (document.caretPositionFromPoint) {
    const p = document.caretPositionFromPoint(x, y)
    return p ? { node: p.offsetNode, offset: p.offset } : null
  }
  if (document.caretRangeFromPoint) {
    const r = document.caretRangeFromPoint(x, y)
    return r ? { node: r.startContainer, offset: r.startOffset } : null
  }
  return null
}

const isW = (c) => /[A-Za-z'’-]/.test(c)

export default function TapTranslate({ enabled }) {
  const [pop, setPop] = useState(null)
  const [online, setOnline] = useState(null) // { word, ar } or { word, error } or { word, loading }
  const ref = useRef(null)

  // a word that is not in the site's dictionary → translate it over the internet
  useEffect(() => {
    if (!pop || pop.hit) return
    const w = pop.word
    let live = true
    setOnline({ word: w, loading: true })
    translateOnline(w)
      .then((ar) => live && setOnline({ word: w, ar }))
      .catch(() => live && setOnline({ word: w, error: true }))
    return () => {
      live = false
    }
  }, [pop])

  useEffect(() => {
    if (!enabled) {
      setPop(null)
      return
    }
    const onClick = (e) => {
      if (ref.current && ref.current.contains(e.target)) return
      if (e.target.closest(IGNORE)) {
        setPop(null)
        return
      }
      const sel = window.getSelection()
      if (sel && String(sel).trim().length > 0) return
      const c = caretAt(e.clientX, e.clientY)
      if (!c || !c.node || c.node.nodeType !== 3) return setPop(null)
      const text = c.node.textContent
      let s = c.offset
      let en = c.offset
      if (!isW(text[s] || '') && isW(text[s - 1] || '')) s--
      if (!isW(text[s] || '')) return setPop(null)
      while (s > 0 && isW(text[s - 1])) s--
      while (en < text.length && isW(text[en])) en++
      const word = text.slice(s, en).replace(/^['’-]+|['’-]+$/g, '')
      if (word.length < 1 || !/[A-Za-z]/.test(word)) return setPop(null)

      // check the click really landed on the word (not empty space after a line)
      const range = document.createRange()
      range.setStart(c.node, s)
      range.setEnd(c.node, en)
      const rect = range.getBoundingClientRect()
      if (e.clientX < rect.left - 4 || e.clientX > rect.right + 4 || e.clientY < rect.top - 4 || e.clientY > rect.bottom + 4) {
        return setPop(null)
      }

      const after = text.slice(en).match(/^[\s]+([A-Za-z'’-]+)(?:\s+([A-Za-z'’-]+))?(?:\s+([A-Za-z'’-]+))?/)
      const words = [word, ...(after ? after.slice(1).filter(Boolean) : [])]
      const hit = lookupPhrase(words)
      setPop({ word, hit, x: rect.left + rect.width / 2, y: rect.bottom, top: rect.top })
    }
    const close = () => setPop(null)
    const onKey = (e) => e.key === 'Escape' && close()
    document.addEventListener('click', onClick)
    window.addEventListener('scroll', close, { passive: true })
    window.addEventListener('resize', close)
    window.addEventListener('hashchange', close)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('scroll', close)
      window.removeEventListener('resize', close)
      window.removeEventListener('hashchange', close)
      document.removeEventListener('keydown', onKey)
    }
  }, [enabled])

  if (!pop) return null
  const { hit, word } = pop
  const W = Math.min(320, window.innerWidth - 16)
  const left = Math.max(8, Math.min(pop.x - W / 2, window.innerWidth - W - 8))
  const below = pop.y + 200 < window.innerHeight
  const style = below ? { left, top: pop.y + 8, width: W } : { left, bottom: window.innerHeight - pop.top + 8, width: W }
  const head = hit ? (hit.len > 1 ? hit.form : hit.base && hit.base !== word.toLowerCase() ? hit.w : word) : word
  const key = hit ? hit.w : word

  return (
    <div className={`tt-pop ${below ? 'down' : 'up'}`} style={style} ref={ref} role="dialog">
      <div className="tt-top">
        <strong className="tt-word">{head}</strong>
        <Speak text={head} small />
        <button className="tt-x" onClick={() => setPop(null)} aria-label="Close">✕</button>
      </div>
      {hit && hit.base && hit.len === 1 && hit.base !== word.toLowerCase() && (
        <div className="tt-form">
          {word} → {hit.w}
        </div>
      )}
      {hit ? (
        <>
          <div className="tt-ar ar keep">{hit.ar}</div>
          {hit.def && <div className="tt-def">{hit.def}</div>}
          {hit.phrase && hit.len === 1 && <div className="tt-def">📌 {hit.phrase}</div>}
          <div className="tt-actions">
            {hit.unit && <a href={`#/unit/${hit.unit}/vocab`} onClick={() => setPop(null)}>Unit {hit.unit} 🔤</a>}
            <button
              className={`tt-save ${isLearned(key) ? 'on' : ''}`}
              onClick={() => {
                addLearned({ w: key, ar: hit.ar, unit: hit.unit })
                setPop({ ...pop })
              }}
            >
              {isLearned(key) ? '★ Saved' : '☆ Save word'}
            </button>
          </div>
        </>
      ) : (
        <OnlineMeaning o={online && online.word === word ? online : { loading: true }} word={word} onSave={() => setPop({ ...pop })} />
      )}
      <a
        className="tt-google"
        href={`https://translate.google.com/?sl=en&tl=ar&text=${encodeURIComponent(head)}`}
        target="_blank"
        rel="noreferrer"
      >
        Google Translate ↗
      </a>
    </div>
  )
}

function OnlineMeaning({ o, word, onSave }) {
  if (o.loading) return <div className="tt-ar tt-loading">…</div>
  if (o.error) return <div className="tt-none">Couldn't translate this word now. Check your internet connection.</div>
  return (
    <>
      <div className="tt-ar ar keep">{o.ar}</div>
      <div className="tt-actions">
        <button
          className={`tt-save ${isLearned(word) ? 'on' : ''}`}
          onClick={() => {
            addLearned({ w: word, ar: o.ar })
            onSave()
          }}
        >
          {isLearned(word) ? '★ Saved' : '☆ Save word'}
        </button>
      </div>
    </>
  )
}
