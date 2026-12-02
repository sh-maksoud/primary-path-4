import { useState } from 'react'
import { units } from '../data/index.js'
import { getBest, starsFor, getStreak, getPoints, getLearned, getLastPlace } from './progress.js'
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
          <p className="ar hero-ar keep">ذاكر لوحدك من غير مدرس: حلول الكتب الخارجية بالشرح، كلمات بالنطق والترجمة، قواعد، ألعاب واختبارات.</p>
        </div>
        <div className="search">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="🔎 Search any word… ابحث عن كلمة" />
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


      <h2 className="sec-title">🗺️ <span className="ar keep">طريقك في المنهج</span></h2>
      <p className="ar keep muted path-hint">اضغط على أي محطة عشان تفتح الوحدة. النجوم بتتملي لما تحل «اختبر نفسك» في كل وحدة.</p>
      <PathMap />

      <a className="story-card" href="https://pygmalion-lemon.vercel.app/" target="_blank" rel="noopener">
        <span className="sc-ic" aria-hidden="true">🎭</span>
        <span className="sc-text">
          <b>Pygmalion · <span className="ar keep">قصة المنهج</span></b>
          <small className="ar keep">شرح القصة فصل فصل بالترجمة والأسئلة والإجابات — بتفتح في صفحة جديدة</small>
        </span>
        <span className="sc-go" aria-hidden="true">↗</span>
      </a>

      <PageFinder />

      <div className="stat-row">
        <div className="stat s1"><b>🔥 {streak}</b><span className="ar keep">أيام متتالية</span></div>
        <div className="stat s2"><b>⭐ {totalStars}<small>/{units.length * 3}</small></b><span className="ar keep">نجوم الوحدات</span></div>
        <div className="stat s3"><b>🎮 {getPoints()}</b><span className="ar keep">نقاط الألعاب</span></div>
        <a className="stat s4" href="#/words"><b>⭐ {getLearned().length}</b><span className="ar keep">كلماتي المحفوظة</span></a>
      </div>

      <div className="home-row">
        <div className="card wod">
          <div className="wod-t">🌟 Word of the Day · <span className="ar keep">كلمة اليوم</span></div>
          <div className="wod-w">
            {wod.w} <Speak text={wod.w} small />
          </div>
          <div className="wod-ar ar keep">{wod.ar}</div>
          {wod.def && <div className="def">{wod.def}</div>}
          {wod.ex && (
            <div className="ex">
              “{wod.ex}” <Speak text={wod.ex} small />
            </div>
          )}
          <a className="pill" href={`#/unit/${wod.unit}/vocab`}>Unit {wod.unit}</a>
        </div>

        <div className="quick">
          {last && (
            <a className="quick-card qc-cont" href={last.hash}>
              <span className="qc-ic">▶</span>
              <span>
                <b className="ar keep">كمّل من حيث توقفت</b>
                <small>{last.label}</small>
              </span>
            </a>
          )}
          <a className="quick-card qc-story" href="https://pygmalion-lemon.vercel.app/" target="_blank" rel="noopener">
            <span className="qc-ic">🎭</span>
            <span><b>Story · Pygmalion</b><small className="ar keep">موقع القصة (صفحة جديدة)</small></span>
          </a>
          <a className="quick-card qc-games" href="#/games">
            <span className="qc-ic">🎮</span>
            <span><b>Games</b><small className="ar keep">العب واتعلم الكلمات</small></span>
          </a>
          <a className="quick-card qc-grammar" href="#/grammar">
            <span className="qc-ic">🧩</span>
            <span><b>Grammar</b><small className="ar keep">كل القواعد في مكان واحد</small></span>
          </a>
          <a className="quick-card qc-exam" href="#/exam">
            <span className="qc-ic">🏆</span>
            <span><b>Final Test</b><small className="ar keep">اختبار شامل على كل الوحدات</small></span>
          </a>
        </div>
      </div>

    </div>
  )
}
