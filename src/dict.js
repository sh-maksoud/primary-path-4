// Glossary for tap-to-translate: unit vocabulary + book notes + common words.
import { units } from './data/index.js'
import { bookGlossary } from './data/bookGlossary.js'
import { common } from './commonWords.js'

const dict = new Map() // key (lower) -> { w, ar, def, unit }

function put(key, entry, strong) {
  const k = key.toLowerCase().replace(/\s+/g, ' ').trim()
  if (!k || !entry.ar) return
  if (!strong && dict.has(k)) return
  dict.set(k, { w: key.trim(), ...entry })
}

// 1) unit vocabulary (strongest source – has definitions & unit)
units.forEach((u) => {
  u.vocab.forEach((g) =>
    g.words.forEach((w) => put(w.w.replace(/\(.*?\)/g, ''), { ar: w.ar, def: w.def, pos: w.pos, unit: u.id }, true))
  )
  ;(u.wordStudy?.groups || []).forEach((g) => g.words.forEach((w) => put(w.w, { ar: w.ar, unit: u.id })))
})

// 2) words explained in the notes of the external books (pre-extracted, so the books load only when opened)
Object.values(bookGlossary).forEach(([w, ar, def]) => put(w, { ar, def }))

// 3) everyday words
Object.entries(common).forEach(([k, v]) => put(k, { ar: v }))

// multi-word entries also answer for their first word (stomp your feet → stomp)
const STOP = new Set(['a', 'an', 'the', 'to', 'be', 'get', 'go', 'make', 'have', 'take', 'do', 'in', 'on', 'at', 'of'])
units.forEach((u) =>
  u.vocab.forEach((g) =>
    g.words.forEach((w) => {
      const parts = w.w.replace(/\(.*?\)/g, '').trim().split(/\s+/)
      if (parts.length < 2) return
      const e = { ar: w.ar, def: w.def, unit: u.id, phrase: w.w }
      // pronoun variants: drive someone crazy → drive me crazy, stomp your feet → stomp his feet
      const base = parts.join(' ')
      const subs = [
        [/\bsomeone\b/, ['me', 'him', 'her', 'you', 'us', 'them']],
        [/\bsomething\b/, ['it', 'them']],
        [/\byour\b/, ['my', 'his', 'her', 'our', 'their']],
        [/\byourself\b/, ['myself', 'himself', 'herself', 'ourselves', 'themselves']],
      ]
      subs.forEach(([re, list]) => re.test(base) && list.forEach((p) => put(base.replace(re, p), e)))
      if (!STOP.has(parts[0].toLowerCase())) put(parts[0], e)
    })
  )
)

// ---- word forms ----
const IRREG = {
  went: 'go', gone: 'go', goes: 'go', was: 'be', were: 'be', been: 'be', is: 'be', are: 'be', am: 'be',
  had: 'have', has: 'have', did: 'do', does: 'do', done: 'do', made: 'make', took: 'take', taken: 'take',
  saw: 'see', seen: 'see', came: 'come', got: 'get', gotten: 'get', gave: 'give', given: 'give', ate: 'eat',
  eaten: 'eat', drank: 'drink', drunk: 'drink', wrote: 'write', written: 'write', ran: 'run', swam: 'swim',
  swum: 'swim', sang: 'sing', sung: 'sing', began: 'begin', begun: 'begin', bought: 'buy', brought: 'bring',
  thought: 'think', taught: 'teach', caught: 'catch', fought: 'fight', found: 'find', felt: 'feel', left: 'leave',
  kept: 'keep', slept: 'sleep', met: 'meet', told: 'tell', said: 'say', paid: 'pay', sold: 'sell', sent: 'send',
  spent: 'spend', built: 'build', lost: 'lose', won: 'win', sat: 'sit', stood: 'stand', understood: 'understand',
  knew: 'know', known: 'know', grew: 'grow', grown: 'grow', threw: 'throw', thrown: 'throw', flew: 'fly',
  flown: 'fly', drew: 'draw', drawn: 'draw', drove: 'drive', driven: 'drive', rode: 'ride', ridden: 'ride',
  wore: 'wear', worn: 'wear', spoke: 'speak', spoken: 'speak', broke: 'break', broken: 'break', chose: 'choose',
  chosen: 'choose', forgot: 'forget', forgotten: 'forget', woke: 'wake', woken: 'wake', fell: 'fall',
  fallen: 'fall', heard: 'hear', held: 'hold', led: 'lead', meant: 'mean', read: 'read', put: 'put', cut: 'cut',
  hit: 'hit', hurt: 'hurt', let: 'let', shut: 'shut', became: 'become', hid: 'hide', hidden: 'hide',
  shook: 'shake', shaken: 'shake', blew: 'blow', blown: 'blow', bit: 'bite', bitten: 'bite', lay: 'lie',
  children: 'child', men: 'man', women: 'woman', feet: 'foot', teeth: 'tooth', mice: 'mouse', people: 'person',
  better: 'good', best: 'good', worse: 'bad', worst: 'bad', isn: 'be', aren: 'be', didn: 'do', doesn: 'do',
  don: 'do', won_t: 'will', can_t: 'can', couldn: 'could', wasn: 'be', weren: 'be', haven: 'have', hasn: 'have',
}

function candidates(w) {
  const out = [w]
  if (IRREG[w]) out.push(IRREG[w])
  const add = (x) => x && x.length > 1 && out.push(x)
  if (w.endsWith("'s")) add(w.slice(0, -2))
  if (w.endsWith('ies')) add(w.slice(0, -3) + 'y')
  if (w.endsWith('ied')) add(w.slice(0, -3) + 'y')
  if (w.endsWith('ves')) { add(w.slice(0, -3) + 'f'); add(w.slice(0, -3) + 'fe') }
  if (w.endsWith('es')) add(w.slice(0, -2))
  if (w.endsWith('s') && !w.endsWith('ss')) add(w.slice(0, -1))
  if (w.endsWith('ed')) {
    add(w.slice(0, -1)); add(w.slice(0, -2))
    if (/(.)\1ed$/.test(w)) add(w.slice(0, -3))
  }
  if (w.endsWith('ing')) {
    add(w.slice(0, -3)); add(w.slice(0, -3) + 'e')
    if (/(.)\1ing$/.test(w)) add(w.slice(0, -4))
  }
  if (w.endsWith('ier')) add(w.slice(0, -3) + 'y')
  if (w.endsWith('iest')) add(w.slice(0, -4) + 'y')
  if (w.endsWith('er')) { add(w.slice(0, -2)); add(w.slice(0, -1)) }
  if (w.endsWith('est')) { add(w.slice(0, -3)); add(w.slice(0, -2)) }
  if (w.endsWith('ly')) { add(w.slice(0, -2)); if (w.endsWith('ily')) add(w.slice(0, -3) + 'y') }
  if (w.endsWith('ful')) add(w.slice(0, -3))
  if (w.endsWith('ness')) add(w.slice(0, -4))
  if (w.startsWith('un')) add(w.slice(2))
  return out
}

export function lookup(word) {
  const w = String(word || '').toLowerCase().replace(/[’]/g, "'").replace(/^[^a-z]+|[^a-z']+$/g, '')
  if (!w) return null
  if (dict.has(w)) return { ...dict.get(w), form: w }
  for (const c of candidates(w)) if (dict.has(c)) return { ...dict.get(c), form: w, base: c }
  return null
}

// Try longest phrase first: words = array of the clicked word and those after it.
export function lookupPhrase(words) {
  const clean = words.map((x) => String(x).toLowerCase().replace(/[’]/g, "'").replace(/[^a-z']/g, ''))
  const firsts = clean[0] ? candidates(clean[0]) : []
  for (let n = Math.min(4, clean.length); n >= 2; n--) {
    const tail = clean.slice(1, n).join(' ')
    for (const f of firsts) {
      const k = f + ' ' + tail
      if (dict.has(k)) return { ...dict.get(k), form: words.slice(0, n).join(' '), len: n }
    }
  }
  const r = lookup(words[0])
  return r ? { ...r, len: 1 } : null
}

export const dictSize = () => dict.size

// All vocab words (for games / word of the day)
export const allVocab = units.flatMap((u) =>
  u.vocab.flatMap((g) => g.words.map((w) => ({ ...w, unit: u.id, unitTitle: u.title })))
)
