// Text-to-speech helper (uses the browser's built-in English voices).
// Only one thing plays at a time; every button is a single play/stop toggle.

const listeners = new Set()
let currentId = null

function safeGet(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    return v === null ? fallback : v
  } catch {
    return fallback
  }
}
function safeSet(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* storage unavailable – ignore */
  }
}

// three speeds only: slow · normal · fast
export const RATES = [
  { v: 0.65, en: 'Slow', ar: 'بطيء' },
  { v: 1, en: 'Normal', ar: 'عادي' },
  { v: 1.35, en: 'Fast', ar: 'سريع' },
]
let rate = parseFloat(safeGet('pp4-rate', '1'))
if (!RATES.some((r) => r.v === rate)) rate = rate < 0.9 ? 0.65 : rate > 1.1 ? 1.35 : 1

// ---- four voices to choose from ----
const SLOTS = [
  { id: 'us-f', label: '👩 American (woman)', ar: 'أمريكي – سيدة', lang: /en[-_]US/i, re: /google us english|samantha|jenny|aria|zira|ava|allison|susan|female/i },
  { id: 'us-m', label: '👨 American (man)', ar: 'أمريكي – رجل', lang: /en[-_]US/i, re: /guy|david|alex\b|christopher|eric|mark|tom|aaron|fred|\bmale/i },
  { id: 'uk-f', label: '👩 British (woman)', ar: 'بريطاني – سيدة', lang: /en[-_]GB/i, re: /uk english female|sonia|libby|hazel|kate|serena|martha|susan|female/i },
  { id: 'uk-m', label: '👨 British (man)', ar: 'بريطاني – رجل', lang: /en[-_]GB/i, re: /uk english male|ryan|george|daniel|arthur|oliver|thomas|\bmale/i },
]
let voiceId = safeGet('pp4-voice', 'us-f')

export function getVoiceOptions() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return []
  const all = window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang))
  const used = new Set()
  const out = []
  SLOTS.forEach((s) => {
    const v =
      all.find((x) => !used.has(x) && s.lang.test(x.lang) && s.re.test(x.name) && !(s.id.endsWith('-f') && /\bmale/i.test(x.name) && !/female/i.test(x.name))) ||
      null
    if (v) {
      used.add(v)
      out.push({ ...s, voice: v })
    }
  })
  // not enough? fill the missing places with other English voices (max 4)
  SLOTS.forEach((s) => {
    if (out.length >= 4 || out.some((o) => o.id === s.id)) return
    const v = all.find((x) => !used.has(x) && s.lang.test(x.lang)) || all.find((x) => !used.has(x))
    if (v) {
      used.add(v)
      out.push({ ...s, voice: v })
    }
  })
  return SLOTS.map((s) => out.find((o) => o.id === s.id)).filter(Boolean)
}
export function getVoiceId() {
  return voiceId
}
export function setVoiceId(id) {
  voiceId = id
  safeSet('pp4-voice', id)
  notify()
}

export function getRate() {
  return rate
}
let lastText = ''
export function setRate(r) {
  rate = r
  safeSet('pp4-rate', String(r))
  // something is playing → restart it at the new speed so the change is heard at once
  if (currentId && lastText && 'speechSynthesis' in window) {
    const id = currentId
    currentId = null
    toggle(id, lastText)
  } else notify()
}
export function isSpeaking() {
  return currentId !== null
}

function notify() {
  listeners.forEach((fn) => fn(currentId))
}

export function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function getCurrent() {
  return currentId
}

function pickVoice() {
  if (!('speechSynthesis' in window)) return null
  const opt = getVoiceOptions()
  const chosen = opt.find((o) => o.id === voiceId) || opt[0]
  if (chosen) return chosen.voice
  const voices = window.speechSynthesis.getVoices()
  const prefs = ['Google US English', 'Samantha', 'Microsoft Aria', 'Microsoft Jenny', 'Microsoft Zira']
  for (const name of prefs) {
    const v = voices.find((x) => x.name.includes(name))
    if (v) return v
  }
  return voices.find((v) => v.lang === 'en-US') || voices.find((v) => v.lang.startsWith('en')) || null
}

export function stop() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
  currentId = null
  notify()
}

export function toggle(id, text) {
  if (!('speechSynthesis' in window)) {
    alert('Sorry, this browser does not support audio. Please use Chrome or Edge.')
    return
  }
  if (currentId === id) {
    stop()
    return
  }
  window.speechSynthesis.cancel()
  lastText = text
  const u = new SpeechSynthesisUtterance(text)
  const v = pickVoice()
  if (v) u.voice = v
  u.lang = v ? v.lang : 'en-US'
  u.rate = rate
  u.onend = () => {
    if (currentId === id) {
      currentId = null
      notify()
    }
  }
  u.onerror = u.onend
  currentId = id
  notify()
  window.speechSynthesis.speak(u)
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  // some browsers load voices asynchronously
  window.speechSynthesis.onvoiceschanged = () => notify()
}

// Read a list of sentences one after another. onIndex(i) is called with the sentence being read,
// and with -1 when reading stops or ends. Any other audio (or tapping again) stops it.
let seqStop = null
export function readAlong(id, sentences, onIndex) {
  if (!('speechSynthesis' in window)) {
    alert('Sorry, this browser does not support audio. Please use Chrome or Edge.')
    return
  }
  if (currentId === id) {
    stop()
    return
  }
  window.speechSynthesis.cancel()
  if (seqStop) seqStop()
  let i = 0
  let alive = true
  const unsub = subscribe((cur) => {
    if (cur !== id) finish()
  })
  function finish() {
    if (!alive) return
    alive = false
    unsub()
    seqStop = null
    onIndex(-1)
  }
  seqStop = finish
  const v = pickVoice()
  const next = () => {
    if (!alive) return
    if (i >= sentences.length) {
      currentId = null
      notify()
      return
    }
    onIndex(i)
    const u = new SpeechSynthesisUtterance(sentences[i])
    if (v) u.voice = v
    u.lang = v ? v.lang : 'en-US'
    u.rate = rate
    u.onend = () => {
      if (!alive || currentId !== id) return
      i += 1
      next()
    }
    u.onerror = () => {
      if (currentId === id) stop()
    }
    window.speechSynthesis.speak(u)
  }
  currentId = id
  notify()
  next()
}
