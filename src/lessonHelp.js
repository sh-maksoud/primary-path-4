// Explanation ("شرح الدرس") for every lesson of the external books.
// A lesson is matched by its title to: the site's grammar explanation, extra explanations below,
// the unit's key words, spelling patterns, reading or writing guides.
import { units } from './data/index.js'

// ---------- extra explanations for topics that are in the books but not in the site's grammar ----------
export const EXTRA = {
  pastSimple: {
    title: 'Past Simple · الماضي البسيط',
    lines: [
      'بنستخدمه لحدث بدأ وانتهى في وقت معيّن في الماضي.',
      'الكلمات الدالة: yesterday – last (week / year) – ago – in 2020 – once upon a time.',
      'الإثبات: الفاعل + الفعل في التصريف الثاني (play → played / go → went).',
      'النفي: didn\'t + الفعل في المصدر → I didn\'t go to school yesterday.',
      'السؤال: Did + الفاعل + المصدر؟ → Did you watch the match? – Yes, I did. / No, I didn\'t.',
      'إضافة ed: play → played | live → lived (ينتهي بـ e نزود d) | study → studied (ساكن + y) | stop → stopped (نضاعف آخر حرف).',
      'أفعال شاذة مشهورة: go → went, see → saw, eat → ate, buy → bought, take → took, make → made, write → wrote.',
    ],
    tip: '⚠️ بعد did و didn\'t الفعل يرجع مصدر: Did he went ✗ → Did he go ✓',
  },
  edIng: {
    title: 'Adjectives ending in -ed / -ing · صفات -ed و -ing',
    lines: [
      '-ed = بتوصف الإحساس (الشخص نفسه حاسس بإيه): I am bored. (أنا زهقان)',
      '-ing = بتوصف الشيء أو الشخص اللي بيسبب الإحساس: The film is boring. (الفيلم ممل)',
      'أمثلة: excited / exciting – tired / tiring – frightened / frightening – interested / interesting – surprised / surprising – embarrassed / embarrassing.',
      'The math lesson was confusing, so the students were confused.',
    ],
    tip: '💡 اسأل نفسك: هو «حاسس» ولا «بيسبب»؟ حاسس → ed | بيسبب → ing',
  },
  pronouns: {
    title: 'Pronouns · الضمائر',
    lines: [
      'ضمائر فاعل (قبل الفعل): I – you – he – she – it – we – they.',
      'ضمائر مفعول (بعد الفعل أو حرف الجر): me – you – him – her – it – us – them.',
      'صفات ملكية (قبل اسم): my – your – his – her – its – our – their → This is my bag.',
      'ضمائر ملكية (بدون اسم بعدها): mine – yours – his – hers – its – ours – theirs → This bag is mine.',
      'ضمائر انعكاسية: myself – yourself – himself – herself – itself – ourselves – yourselves – themselves.',
    ],
    tip: '💡 لو بعدها اسم → my/your/her… | لو مفيش اسم بعدها → mine/yours/hers…',
  },
  superlatives: {
    title: 'Superlatives · صيغة التفضيل (الأكثر)',
    lines: [
      'بنقارن شيء بمجموعة كاملة (3 أو أكثر): the + صفة + est / the most + صفة.',
      'صفة قصيرة: tall → the tallest | big → the biggest | nice → the nicest.',
      'صفة تنتهي بـ y: happy → the happiest | easy → the easiest.',
      'صفة طويلة: the most beautiful / the most interesting | الأقل: the least expensive.',
      'شاذة: good → better → the best | bad → worse → the worst | far → farther → the farthest.',
      'مثال: Jupiter is the biggest planet in our solar system.',
    ],
    tip: '💡 than = مقارنة بين اثنين (-er / more) | the … in / of = تفضيل على الكل (-est / the most)',
  },
  zeroCond: {
    title: 'Zero Conditional · الشرطية الصفرية',
    lines: [
      'للحقائق العلمية والأشياء اللي دايمًا بتحصل.',
      'If + مضارع بسيط , مضارع بسيط → If you heat ice, it melts.',
      'الأولى (First Conditional) لموقف محتمل في المستقبل: If it rains, we will stay home.',
    ],
    tip: '💡 حقيقة دايمًا = مضارع + مضارع | احتمال في المستقبل = مضارع + will',
  },
  prepAdj: {
    title: 'Prepositions after Adjectives · حروف الجر بعد الصفات',
    lines: [
      'afraid of / scared of / proud of / jealous of / tired of / full of',
      'good at / bad at / surprised at',
      'interested in',
      'angry with / bored with / pleased with / (angry about something)',
      'kind to / nice to / similar to',
      'famous for / sorry for / responsible for / ready for',
      'different from',
      'married to / excited about / worried about / sad about',
      'بعد حرف الجر الفعل بياخد ing: She is good at drawing.',
    ],
    tip: '💡 احفظها «كلمة + حرف» مع بعض كأنها كلمة واحدة.',
  },
  alsoToo: {
    title: 'also – too – either · كمان / أيضًا',
    lines: [
      'also: قبل الفعل الأساسي وبعد verb to be → I also like reading. / She is also kind.',
      'too: في آخر الجملة المثبتة → I like reading, too.',
      'either: في آخر الجملة المنفية → I don\'t like football, either.',
    ],
    tip: '💡 مثبت في الآخر = too | منفي في الآخر = either | في النص = also',
  },
  presVsPerfect: {
    title: 'Present Simple vs Present Perfect · المضارع البسيط والمضارع التام',
    lines: [
      'Present Simple: للعادات والحقائق → She plays tennis every day. (every day – always – usually – often)',
      'Present Perfect: have / has + التصريف الثالث → حدث في الماضي ونتيجته موجودة أو الوقت غير محدد.',
      'He has finished his homework. | Have you ever been to Luxor?',
      'كلمات المضارع التام: ever – never – just – already – yet – for – since – so far – recently.',
    ],
    tip: '💡 he / she / it → has | I / you / we / they → have',
  },
  storyElements: {
    title: 'Story Elements · عناصر القصة',
    lines: [
      'Characters (الشخصيات): مين في القصة.',
      'Setting (المكان والزمان): فين ومتى حصلت القصة.',
      'Problem (المشكلة): إيه اللي حصل وعمل مشكلة.',
      'Events (الأحداث): اللي حصل بالترتيب – Beginning / Middle / End.',
      'Solution (الحل): المشكلة اتحلت إزاي.',
      'Theme / Lesson (الدرس المستفاد): الرسالة اللي القصة عاوزة توصلها.',
    ],
  },
  mainIdea: {
    title: 'Main Idea & Details · الفكرة الرئيسية والتفاصيل',
    lines: [
      'Main idea = الفكرة اللي الفقرة كلها بتتكلم عنها (غالبًا في أول جملة أو آخر جملة).',
      'Details = الجمل اللي بتشرح وتدعم الفكرة (أمثلة – أرقام – أسباب).',
      'عشان تختار الـ main idea: اختار الإجابة اللي «تغطي» الفقرة كلها، مش تفصيلة صغيرة منها.',
    ],
  },
  sequence: {
    title: 'Sequence of Events · ترتيب الأحداث',
    lines: [
      'كلمات الترتيب: First – Then – Next – After that – Later – Finally / In the end.',
      'كلمات الوقت: In 1922 – Before – After – When – While – Meanwhile.',
      'عشان ترتب الأحداث: دوّر على كلمات الترتيب والتواريخ في القطعة.',
    ],
  },
  journal: {
    title: 'Writing: A Journal Entry · كتابة يوميات',
    lines: [
      'ابدأ بالتاريخ: Monday, 5th October',
      'Dear Diary, (اختياري)',
      'اكتب بضمير I وبالماضي البسيط: Today I went to… / I felt…',
      'احكي اللي حصل بالترتيب واستخدم كلمات الإحساس (excited, nervous, proud).',
      'اختم بإحساسك أو اللي هتعمله بعد كده: I can\'t wait to… / I hope…',
    ],
  },
  email: {
    title: 'Writing: An Informal Email · إيميل غير رسمي',
    lines: [
      'التحية: Hi / Dear + الاسم,',
      'السؤال عن الحال: How are you? I hope you are well.',
      'سبب الرسالة والتفاصيل في فقرة أو اثنين.',
      'الختام: Write back soon. / See you soon.',
      'التوقيع: Love, / Best wishes, + اسمك',
    ],
  },
  blog: {
    title: 'Writing: A Blog Post · تدوينة',
    lines: [
      'عنوان جذاب.',
      'مقدمة تشد القارئ: Have you ever…? / Today I want to tell you about…',
      'فقرات قصيرة فيها رأيك وأسبابك وأمثلة.',
      'خاتمة فيها سؤال للقراء: What do you think? Leave a comment!',
    ],
  },
  brochure: {
    title: 'Writing: A Brochure · كتيب دعائي',
    lines: [
      'اسم المكان كعنوان كبير.',
      'عناوين فرعية: Where is it? – What can you see? – Opening hours – Tickets.',
      'استخدم صفات جذابة: amazing, ancient, beautiful, famous.',
      'جمل قصيرة وواضحة ونقط (bullet points).',
      'جملة دعوة في الآخر: Come and visit us! / Don\'t miss it!',
    ],
  },
  irregular: {
    title: 'Irregular Verbs · الأفعال الشاذة',
    lines: [
      'الأفعال دي ما بتاخدش ed، ولازم تتحفظ بتصريفاتها الثلاثة (مصدر – ماضي – تصريف ثالث).',
      'go – went – gone | see – saw – seen | eat – ate – eaten | write – wrote – written | take – took – taken',
      'التصريف التالت بيُستخدم مع have / has (المضارع التام): I have seen this film.',
    ],
  },
  tests: {
    title: 'How to answer a test · إزاي تحل الامتحان',
    lines: [
      'اقرأ السؤال كله قبل ما تختار، ودوّر على الكلمات الدالة (yesterday – while – ever – than…).',
      'في سؤال الكلمات: جرّب كل اختيار في الجملة واسأل نفسك «هل المعنى مظبوط؟».',
      'في القطعة: اقرأ الأسئلة الأول، وبعدين دوّر على الإجابة في القطعة.',
      'راجع الإجابة: كل سؤال ليه «شرح الإجابة» تحته — افتحه لو غلطت.',
    ],
  },
}

// find a site grammar block by title words (any unit)
function siteGrammar(re) {
  for (const u of units) {
    const g = u.grammar.find((x) => re.test(x.title))
    if (g) return { g, unit: u.id }
  }
  return null
}

const GRAMMAR_MAP = [
  [/interrupted|past continuous/i, /interrupted/i],
  [/first conditional|zero & first/i, /first conditional/i],
  [/reflexive/i, /reflexive/i],
  [/comparative/i, /comparatives/i],
  [/ever \/ never|ever and never|with ever/i, /ever and never/i],
  [/yet|already|just/i, /already, just and yet/i],
  [/used to/i, /used to/i],
  [/how long/i, /how long/i],
  [/vs past simple|present perfect vs/i, /past simple/i],
  [/present perfect( simple| \(review\))?$|present perfect simple|^grammar – present perfect$/i, /have you ever/i],
]

const EXTRA_MAP = [
  [/past simple(?! &)|grammar – past simple$/i, 'pastSimple'],
  [/-ed (and|&) -ing|adjectives ending/i, 'edIng'],
  [/pronouns &|^grammar – pronouns/i, 'pronouns'],
  [/superlative/i, 'superlatives'],
  [/zero/i, 'zeroCond'],
  [/prepositions following|prepositions after/i, 'prepAdj'],
  [/also, too|either/i, 'alsoToo'],
  [/simple present vs|present simple vs/i, 'presVsPerfect'],
  [/story elements/i, 'storyElements'],
  [/main idea/i, 'mainIdea'],
  [/sequence/i, 'sequence'],
  [/journal/i, 'journal'],
  [/email/i, 'email'],
  [/blog/i, 'blog'],
  [/brochure/i, 'brochure'],
  [/irregular/i, 'irregular'],
  [/test|model test/i, 'tests'],
  [/past simple & used to/i, 'pastSimple'],
]

export function lessonHelp(title, unitId) {
  const t = title || ''
  const unit = units.find((u) => u.id === unitId)
  const out = { grammar: [], extra: [], vocab: null, spelling: null, link: null }

  if (/grammar|conditional|pronoun|comparative|perfect|used to|past/i.test(t)) {
    GRAMMAR_MAP.forEach(([re, gre]) => {
      if (re.test(t)) {
        const hit = siteGrammar(gre)
        if (hit && !out.grammar.some((x) => x.g === hit.g)) out.grammar.push(hit)
      }
    })
  }
  EXTRA_MAP.forEach(([re, key]) => {
    if (re.test(t) && !out.extra.includes(key)) out.extra.push(key)
  })

  const kw = t.match(/key words?\s*(\d)(?:\s*(?:&|and)\s*(\d))?/i)
  if (kw && unit) {
    const nums = [kw[1], kw[2]].filter(Boolean).map(Number)
    out.vocab = unit.vocab.filter((g) => nums.some((n) => new RegExp('\\b' + n + '\\b').test(g.group)))
  } else if (/vocabulary/i.test(t) && unit) {
    out.vocab = unit.vocab
  }
  if (/spelling/i.test(t) && unit) out.spelling = unit.wordStudy
  if (/writing/i.test(t)) out.link = { tab: 'writing', en: 'Writing guide', ar: 'شرح الكتابة في الموقع' }
  else if (/read/i.test(t)) out.link = { tab: 'reading', en: 'Reading guide', ar: 'شرح القراءة في الموقع' }
  else if (/general exercises/i.test(t)) out.link = { tab: 'grammar', en: 'Unit grammar', ar: 'قواعد الوحدة' }
  return out
}
