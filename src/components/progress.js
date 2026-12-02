// Progress saved in the browser (localStorage).
function read(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    return v === null ? fallback : JSON.parse(v)
  } catch {
    return fallback
  }
}
function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignore */
  }
}

export function getBest(key) {
  try {
    const v = localStorage.getItem('pp4-best-' + key)
    return v === null ? null : Number(v)
  } catch {
    return null
  }
}

export function saveBest(key, score) {
  try {
    const prev = getBest(key)
    if (prev === null || score > prev) localStorage.setItem('pp4-best-' + key, String(score))
  } catch {
    /* ignore */
  }
  markActive()
}

// ⭐ stars from a percentage
export const starsFor = (pct) => (pct === null ? 0 : pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0)

// ---- daily streak ----
const today = () => new Date().toISOString().slice(0, 10)
export function markActive() {
  const s = read('pp4-streak', { last: null, days: 0 })
  const t = today()
  if (s.last === t) return s
  const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
  const next = { last: t, days: s.last === y ? s.days + 1 : 1 }
  write('pp4-streak', next)
  return next
}
export function getStreak() {
  const s = read('pp4-streak', { last: null, days: 0 })
  const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
  return s.last === today() || s.last === y ? s.days : 0
}

// ---- my dictionary (words the student saved) ----
export function getLearned() {
  return read('pp4-learned', [])
}
export function isLearned(w) {
  return getLearned().some((x) => x.w.toLowerCase() === String(w).toLowerCase())
}
export function addLearned(item) {
  const list = getLearned()
  const i = list.findIndex((x) => x.w.toLowerCase() === item.w.toLowerCase())
  if (i >= 0) list.splice(i, 1)
  else list.unshift(item)
  write('pp4-learned', list.slice(0, 500))
  markActive()
}

// ---- last place visited ----
export function setLastPlace(hash, label) {
  write('pp4-last', { hash, label })
}
export function getLastPlace() {
  return read('pp4-last', null)
}

// ---- game scores ----
export function addPoints(n) {
  write('pp4-points', read('pp4-points', 0) + n)
  markActive()
}
export function getPoints() {
  return read('pp4-points', 0)
}
