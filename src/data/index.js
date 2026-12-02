// Content is written compactly (arrays) in unitN.js and normalised here into objects.
import u1 from './unit1.js'
import u2 from './unit2.js'
import u3 from './unit3.js'
import u4 from './unit4.js'
import u5 from './unit5.js'
import u6 from './unit6.js'
import u7 from './unit7.js'
import u8 from './unit8.js'
import u9 from './unit9.js'
import plus1 from './grammarPlus1.js'
import plus2 from './grammarPlus2.js'

const plus = { ...plus1, ...plus2 }

const ex = (e) => (Array.isArray(e) ? { en: e[0], ar: e[1] } : e)
const qa = (x) => (Array.isArray(x) ? { q: x[0], a: x[1], why: x[2] } : x)
const word = (w) => (Array.isArray(w) ? { w: w[0], ar: w[1], def: w[2], ex: w[3], pos: w[4] } : w)
const mcq = (x) => (Array.isArray(x) ? { q: x[0], options: x[1], answer: x[2], why: x[3] } : x)
const use = (u) => (Array.isArray(u) ? { ar: u[0], en: u[1] } : u)
const mis = (m) => (Array.isArray(m) ? { wrong: m[0], right: m[1], why: m[2] } : m)

function normalise(u) {
  return {
    ...u,
    vocab: u.vocab.map((g) => ({ ...g, words: g.words.map(word) })),
    readings: u.readings.map((r) => ({
      ...r,
      points: r.points && r.points.map(ex),
      questions: r.questions && r.questions.map(qa),
    })),
    oracy: u.oracy && { ...u.oracy, phrases: u.oracy.phrases.map(ex) },
    grammar: u.grammar.map((g, gi) => ({
      ...g,
      ...((plus[u.id] && plus[u.id][gi]) || {}),
      uses: g.uses && g.uses.map(use),
      examples: g.examples && g.examples.map(ex),
      mistakes: g.mistakes && g.mistakes.map(mis),
      check: g.check && g.check.map(qa),
    })),
    wordStudy: {
      ...u.wordStudy,
      groups: u.wordStudy.groups.map((g) => ({ ...g, words: g.words.map((w) => (Array.isArray(w) ? { w: w[0], ar: w[1] } : w)) })),
    },
    writing: {
      ...u.writing,
      examples: u.writing.examples.map(ex),
      useful: u.writing.useful && u.writing.useful.map(ex),
      practice: u.writing.practice && u.writing.practice.map(qa),
    },
    practice: u.practice.map((s) => ({ ...s, items: s.items.map(qa) })),
    quiz: [...u.quiz, ...((plus[u.id] || []).flatMap((p) => p.mcq || []))].map(mcq),
  }
}

export const units = [u1, u2, u3, u4, u5, u6, u7, u8, u9].map(normalise)
