// Translates an English word into Arabic over the internet, for words that are not in the site's own dictionary.
// Tries Google's free endpoint first, then MyMemory. Results are cached for the visit.
const cache = new Map()

async function google(text) {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&q=${encodeURIComponent(text)}`
  const r = await fetch(url)
  if (!r.ok) throw new Error('google ' + r.status)
  const j = await r.json()
  const out = (j[0] || []).map((p) => p[0]).join('').trim()
  if (!out) throw new Error('empty')
  return out
}

async function myMemory(text) {
  const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|ar`)
  if (!r.ok) throw new Error('mymemory ' + r.status)
  const j = await r.json()
  const out = (j.responseData && j.responseData.translatedText) || ''
  if (!out || /[A-Za-z]{3,}/.test(out)) throw new Error('bad')
  return out.trim()
}

export function translateOnline(text) {
  const k = text.toLowerCase().trim()
  if (cache.has(k)) return cache.get(k)
  const p = google(k)
    .catch(() => myMemory(k))
    .catch((e) => {
      cache.delete(k) // try again next time
      throw e
    })
  cache.set(k, p)
  return p
}
