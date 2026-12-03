import { useState } from 'react'
import { units } from '../data/index.js'
import { getBest, starsFor, getStreak, getLastPlace } from './progress.js'
import { allVocab } from '../dict.js'
import Speak from './Speak.jsx'
import PageFinder from './PageFinder.jsx'
import PathMap from './PathMap.jsx'
import HeroTitle from './HeroTitle.jsx'

function wordOfDay() {
  const d = new Date()
  const n = d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate()
  return allVocab[(n * 7919) % allVocab.length]
}

export default function Home() {
  const [q, setQ] = useState('')
  const term = q.trim().toLowerCase()
  const wod = wordOfDay()
  const last = getLastPlace()
  const streak = getStreak()
  const totalStars = units.reduce((s, u) => s + starsFor(getBest(`unit-${u.id}`)), 0)

  const hits =
    term.length > 1
      ? allVocab.filter((w) => w.w.toLowerCase().includes(term) || (w.ar || '').includes(q.trim()))
      : []

  return (
    <div>
      <section className="hero home-hero">
        <div className="hero-text">
          <p className="hero-kicker">Cambridge</p>
          <HeroTitle />
          <p className="hero-tag">Everything you need for Primary Path 4, all in one place.</p>
          <div className="hero-chips">
            {last && (
              <a className="chip chip-go" href={last.hash}>▶ Continue · {last.label}</a>
            )}
            <span className="chip" title="Days in a row">🔥 {streak} {streak === 1 ? 'day' : 'days'}</span>
            <span className="chip" title="Stars from the unit quizzes">⭐ {totalStars}/{units.length * 3}</span>
          </div>
        </div>
        <div className="search">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="🔎 Search any word" />
        </div>
      </section>

      {term.length > 1 && (
        <section className="card pop-in">
          <h3>Search results ({hits.length})</h3>
          {hits.length === 0 && <p className="muted">No words found.</p>}
          <ul className="hit-list">
            {hits.slice(0, 40).map((h, i) => (
              <li key={i}>
                <a href={`#/unit/${h.unit}/vocab`}>
                  <strong>{h.w}</strong> <span className="ar">— {h.ar}</span>
                  <span className="pill">Unit {h.unit}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <h2 className="sec-title">🗺️ Your learning path</h2>
      <p className="muted path-hint">Tap a stop to open a unit. Earn stars by taking the quiz in each unit.</p>
      <PathMap />

      <PageFinder />

      <a className="story-card" href="https://pygmalion-lemon.vercel.app/" target="_blank" rel="noopener">
        <span className="sc-ic" aria-hidden="true">🎭</span>
        <span className="sc-text">
          <b>Pygmalion · The class reader</b>
          <small>Every chapter explained, with translation, questions and answers.</small>
        </span>
        <span className="sc-go" aria-hidden="true">↗</span>
      </a>

      <div className="card wod">
        <div className="wod-t">🌟 Word of the day</div>
        <div className="wod-main">
          <div className="wod-w">
            {wod.w} <Speak text={wod.w} small />
          </div>
          <div className="wod-ar ar keep">{wod.ar}</div>
        </div>
        {wod.ex && (
          <div className="ex">
            “{wod.ex}” <Speak text={wod.ex} small />
          </div>
        )}
        <a className="pill" href={`#/unit/${wod.unit}/vocab`}>Unit {wod.unit}</a>
      </div>
    </div>
  )
}
