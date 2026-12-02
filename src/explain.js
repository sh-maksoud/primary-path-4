// Automatic short explanation for a multiple-choice answer (Arabic), so the student
// understands WHY without a teacher: grammar clue + meanings of the choices.
import { lookup, lookupPhrase } from './dict.js'

const REFLEX = ['myself', 'yourself', 'himself', 'herself', 'itself', 'ourselves', 'yourselves', 'themselves']
const POSS_ADJ = ['my', 'your', 'his', 'her', 'its', 'our', 'their']
const POSS_PRO = ['mine', 'yours', 'hers', 'ours', 'theirs']
const SUBJ = ['i', 'you', 'he', 'she', 'it', 'we', 'they']
const OBJ = ['me', 'him', 'us', 'them']

const meaning = (txt) => {
  const words = String(txt).trim().split(/\s+/)
  if (words.length > 4) return null
  const r = words.length > 1 ? lookupPhrase(words) : lookup(words[0])
  if (!r || (words.length > 1 && r.len !== words.length)) return null
  return r.ar
}

export function explainMcq(q, opts, a) {
  const ans = String(opts[a] || '').trim()
  const A = ans.toLowerCase()
  const Q = ' ' + String(q).toLowerCase() + ' '
  const rules = []

  if (REFLEX.includes(A)) rules.push('ضمير انعكاسي: الفاعل بيعمل الفعل لنفسه، فنختار الضمير اللي يناسب الفاعل (he → himself / they → themselves).')
  else if (POSS_PRO.includes(A)) rules.push('ضمير ملكية: مفيش اسم بعده، فنستخدم mine / yours / hers… بدل my / your / her.')
  else if (POSS_ADJ.includes(A) && !SUBJ.includes(A)) rules.push('صفة ملكية: بييجي بعدها اسم (my book / their house).')
  else if (OBJ.includes(A)) rules.push('ضمير مفعول: بييجي بعد الفعل أو حرف الجر (with me / help them).')
  else if (SUBJ.includes(A) && /^\s*_{3,}/.test(q)) rules.push('ضمير فاعل: في أول الجملة قبل الفعل.')

  if (/\bthan\b/.test(Q) && (/(er|ier)$/.test(A) || /^(more|less) /.test(A) || ['better', 'worse', 'farther'].includes(A)))
    rules.push('مقارنة بين اثنين: لما نلاقي than نستخدم صفة + er أو more / less + صفة.')
  if (/^the (most|least) |^the \w+est$|^(best|worst)$/.test(A) || /\bthe \w+est\b/.test(A))
    rules.push('تفضيل (الأكثر): the + صفة + est أو the most + صفة، لما نقارن بمجموعة كاملة.')
  if (['a', 'an', 'the'].includes(A))
    rules.push(A === 'an' ? 'an قبل كلمة تبدأ بصوت متحرك (a, e, i, o, u).' : A === 'a' ? 'a قبل كلمة مفردة تبدأ بصوت ساكن.' : 'the لشيء معروف أو وحيد (the sun / the moon).')

  if (/^(was|were) \w+ing$/.test(A) || (/\bwhile\b/.test(Q) && /ing$/.test(A)))
    rules.push('الماضي المستمر: was / were + ing لحدث كان مستمر في الماضي (غالبًا بعد while).')
  else if (/\bwhen\b/.test(Q) && /\b(was|were) \w+ing\b/.test(Q) && /ed$|^(went|saw|came|rang|fell|broke|began|ran|took|made)$/.test(A))
    rules.push('الماضي المقاطَع: الحدث القصير اللي قطع الحدث المستمر بييجي ماضي بسيط بعد when.')
  if (/^(used to|didn't use to|use to)/.test(A)) rules.push('used to + مصدر = عادة في الماضي وانتهت. بعد didn\'t نقول use to (بدون d).')
  if (/^(has|have|hasn't|haven't) \w+/.test(A) || /\b(ever|never|yet|already|just|since|for)\b/.test(Q) && /(ed|en|wn|ne)$/.test(A))
    rules.push('المضارع التام: have / has + التصريف الثالث. كلماته: ever, never, just, already, yet, for, since.')
  if (A === 'since') rules.push('since + نقطة بداية (2020 / Monday / I was six).')
  if (A === 'for') rules.push('for + مدة زمنية (two years / a long time).')
  if (['yet', 'already', 'just'].includes(A))
    rules.push({ yet: 'yet في آخر الجملة المنفية والسؤال.', already: 'already في الإثبات بين have/has والتصريف الثالث.', just: 'just = لسه حالًا، بين have/has والتصريف الثالث.' }[A])
  if (['ever', 'never'].includes(A)) rules.push(A === 'ever' ? 'ever = قبل كده، في السؤال: Have you ever…?' : 'never = عمري ما، في جملة مثبتة الشكل ومعناها نفي.')
  if (/\bif\b/.test(Q) && /^will |'ll /.test(A)) rules.push('الشرطية الأولى: If + مضارع ، will + مصدر.')
  if (['also', 'too', 'either'].includes(A))
    rules.push({ also: 'also في وسط الجملة قبل الفعل.', too: 'too في آخر الجملة المثبتة.', either: 'either في آخر الجملة المنفية.' }[A])
  if (/ed$/.test(A) && opts.some((o) => String(o).toLowerCase() === A.replace(/ed$/, 'ing')))
    rules.push('صفة -ed لإحساس الشخص نفسه (I am bored).')
  if (/ing$/.test(A) && opts.some((o) => String(o).toLowerCase() === A.replace(/ing$/, 'ed')))
    rules.push('صفة -ing للشيء اللي بيسبب الإحساس (The film is boring).')
  if (/\b(yesterday|ago|last)\b/.test(Q) && !/^(was|were) \w+ing$/.test(A) && !/^(has|have)/.test(A))
    rules.push('كلمة yesterday / ago / last = ماضي بسيط.')

  // meanings of the choices (for vocabulary questions)
  const means = opts
    .map((o, i) => ({ o, ar: meaning(o), ok: i === a }))
    .filter((x) => x.ar)
  const showMeans = means.length >= 2 || (means.length === 1 && means[0].ok)
  return { rules: [...new Set(rules)].slice(0, 2), means: showMeans ? means : [] }
}
