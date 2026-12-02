// Extra grammar depth for units 1–5. Keyed by unit id → [grammar 1, grammar 2]
// signals: key words that tell you which grammar to use
// steps: how to answer an exam question step by step
// more: extra examples [en, ar]
// compare: comparison table with a similar rule
// exam: exam tips
// drills: { easy, medium, hard } → [question, answer]
// mcq: [q, [a,b,c,d], correctIndex, why] (added to the unit quiz)

export default {
  1: [
    {
      signals: [["while", "بينما (قبل الحدث الطويل)"], ["when", "عندما (غالبًا قبل الحدث القصير)"], ["suddenly", "فجأة (حدث قصير)"], ["as", "بينما / أثناء"]],
      steps: [
        "اقرأ الجملة وحدد الحدثين.",
        "اسأل: أي حدث كان مستمرًا (طويل)؟ ← was/were + V-ing.",
        "أي حدث حصل فجأة وقطعه (قصير)؟ ← الماضي البسيط V2.",
        "اختر was مع المفرد (I/he/she/it) و were مع الجمع (you/we/they).",
        "لو الجملة بدأت بـ While أو When ضع فاصلة بعد الجزء الأول.",
      ],
      more: [
        ["While Mom *was cooking*, the cat *jumped* on the table.", "بينما كانت أمي تطبخ، قفزت القطة على الطاولة."],
        ["I *was sleeping* when the alarm *rang*.", "كنت نائمًا عندما رن المنبه."],
        ["They *were having* a picnic when it suddenly *started* to rain.", "كانوا في نزهة عندما بدأ المطر فجأة."],
        ["While he *was riding* his bike, he *saw* a fox.", "بينما كان يركب دراجته رأى ثعلبًا."],
        ["*Was* she *crying* when you *arrived*? – Yes, she *was*.", "هل كانت تبكي عندما وصلت؟ – نعم."],
        ["We *weren't listening* when the teacher *gave* the homework.", "لم نكن منتبهين عندما أعطى المعلم الواجب."],
        ["While two things happen at the same time: I *was reading* while my sister *was drawing*.", "حدثان طويلان معًا ← الاثنان ماضٍ مستمر."],
      ],
      compare: {
        title: "Past Simple vs Past Progressive",
        head: ["Past Simple (V2)", "Past Progressive (was/were + ing)"],
        rows: [
          ["حدث قصير منتهٍ", "حدث طويل كان مستمرًا"],
          ["I watched TV yesterday.", "I was watching TV at 8 o'clock yesterday."],
          ["كلمات: yesterday, ago, last, suddenly", "كلمات: while, at that time, at 8 o'clock yesterday"],
          ["أحداث متتالية: I got up, washed and left.", "حدثان طويلان معًا: I was reading while she was drawing."],
        ],
      },
      exam: [
        "في سؤال «أعد الكتابة» بـ While: الحدث الطويل يأتي بعد While مباشرة.",
        "لو في سؤال الأقواس فعلين، الأول غالبًا مستمر والثاني بسيط — لكن اقرأ المعنى دائمًا!",
        "احذر الأفعال غير المنتظمة في الماضي: fall→fell, break→broke, ring→rang, see→saw, hear→heard, lose→lost.",
      ],
      drills: {
        easy: [
          ["I ______ (watch) TV when you called.", "was watching"],
          ["They ______ (play) when it rained.", "were playing"],
          ["She was walking when she ______ (fall).", "fell"],
          ["While we ______ (eat), the phone rang.", "were eating"],
          ["He ______ (see) a snake while he was walking.", "saw"],
        ],
        medium: [
          ["While Ahmed ______ (study), his brother ______ (turn) on the music.", "was studying – turned"],
          ["What ______ you ______ (do) when the teacher came in?", "were – doing"],
          ["I ______ (not / listen) when she said my name.", "wasn't listening"],
          ["The children ______ (sleep) when the storm ______ (begin).", "were sleeping – began"],
          ["While I ______ (wait) for the bus, I ______ (meet) my friend.", "was waiting – met"],
        ],
        hard: [
          ["Join: I was swimming. I lost my ring. (While)", "While I was swimming, I lost my ring."],
          ["Join: The baby slept. The doorbell rang. (when)", "The baby was sleeping when the doorbell rang."],
          ["Correct: While I washed the dishes, I was breaking a glass.", "While I was washing the dishes, I broke a glass."],
          ["Ask about the underlined: She was reading *a comic* when I came.", "What was she reading when you came?"],
          ["Make negative: They were playing when we arrived.", "They weren't playing when we arrived."],
        ],
      },
      mcq: [
        ["While I ______ my bike, I fell off.", ["rode", "was riding", "ride", "am riding"], 1, "بعد while حدث طويل."],
        ["The lights went out while we ______ dinner.", ["had", "were having", "have", "was having"], 1, "we ← were + ing."],
        ["What ______ you doing at 9 p.m. yesterday?", ["was", "were", "did", "are"], 1, "you ← were."],
        ["She ______ her finger while she was cutting bread.", ["cut", "was cutting", "cuts", "cutting"], 0, "cut تصريفها الثاني cut."],
        ["I wasn't ______ when the teacher asked me.", ["listen", "listened", "listening", "listens"], 2, "was/wasn't + ing."],
        ["Suddenly the phone ______ while I was sleeping.", ["was ringing", "rang", "rings", "ringed"], 1, "suddenly ← حدث قصير. ring → rang."],
      ],
    },
    {
      signals: [["If", "لو / إذا"], ["unless", "إلا إذا (= if not)"], ["will / won't", "سوف / لن"], ["tomorrow, next …", "كلمات مستقبل"]],
      steps: [
        "ابحث عن كلمة If.",
        "الفعل اللي بعد If مباشرة ← مضارع بسيط (ومع he/she/it أضف s).",
        "الفعل في الجزء الآخر (النتيجة) ← will / won't + مصدر.",
        "لا تضع will أبدًا في نفس جزء If.",
        "ضع فاصلة لو بدأت الجملة بـ If.",
      ],
      more: [
        ["If you *heat* ice, it *will melt*.", "لو سخنت الثلج سيذوب."],
        ["If my dad *gets* a new car, he*'ll take* us to Alexandria.", "لو اشترى أبي سيارة جديدة سيأخذنا للإسكندرية."],
        ["We *won't go* out if it *is* too cold.", "لن نخرج لو كان الجو باردًا جدًا."],
        ["*Will* you *help* me if I *don't understand*?", "هل ستساعدني لو لم أفهم؟"],
        ["*Unless* you *hurry*, you*'ll miss* the bus.", "إلا إذا أسرعت ستفوتك الحافلة."],
        ["If she *doesn't eat* breakfast, she*'ll feel* hungry.", "لو لم تفطر ستشعر بالجوع."],
      ],
      compare: {
        title: "if vs unless",
        head: ["if … not", "unless"],
        rows: [
          ["If you don't study, you'll fail.", "Unless you study, you'll fail."],
          ["If it doesn't rain, we'll play.", "Unless it rains, we'll play."],
          ["تريك", "unless = if not ← لا نضع not مع unless"],
        ],
      },
      exam: [
        "أشهر سؤال: صحّح الخطأ (If it will rain) ← If it rains.",
        "عند التحويل من unless إلى if: أضف don't/doesn't. ومن if not إلى unless: احذف not.",
        "أسئلة التحذير بـ or: Hurry or you'll be late = If you don't hurry, you'll be late.",
      ],
      drills: {
        easy: [
          ["If it ______ (rain), we'll stay home.", "rains"],
          ["If you study, you ______ (pass).", "will pass"],
          ["If she ______ (be) tired, she will sleep early.", "is"],
          ["We ______ (go) to the zoo if Dad has time.", "will go"],
          ["If I ______ (find) your pen, I'll give it to you.", "find"],
        ],
        medium: [
          ["If he ______ (not / wake up) early, he ______ (be) late.", "doesn't wake up – will be"],
          ["What ______ you ______ (do) if you win the prize?", "will – do"],
          ["If they ______ (not / water) the plants, they ______ (die).", "don't water – will die"],
          ["I ______ (not / tell) anyone if you ______ (tell) me the secret.", "won't tell – tell"],
          ["If Mona ______ (miss) the bus, she ______ (walk).", "misses – will walk"],
        ],
        hard: [
          ["Rewrite with Unless: If you don't practice, you won't improve.", "Unless you practice, you won't improve."],
          ["Rewrite with If: Study hard or you will fail.", "If you don't study hard, you will fail."],
          ["Correct: If he will come, I will be happy.", "If he comes, I will be happy."],
          ["Complete: If I feel nervous before the test, I ______.", "Model: will take a deep breath and count to ten."],
          ["Rewrite starting with the result: If you eat too much, you'll feel sick.", "You'll feel sick if you eat too much."],
        ],
      },
      mcq: [
        ["If he ______ hard, he will win.", ["train", "trains", "will train", "trained"], 1, "he ← trains."],
        ["Unless you hurry, you ______ the train.", ["miss", "will miss", "missed", "missing"], 1, ""],
        ["If it ______ cold, I'll wear my coat.", ["is", "will be", "was", "be"], 0, ""],
        ["______ you study, you won't pass.", ["If", "Unless", "When", "While"], 1, "unless = if not."],
        ["She won't come if you ______ her.", ["don't invite", "won't invite", "not invite", "doesn't invite"], 0, ""],
        ["What will you do if you ______ lost?", ["get", "will get", "got", "gets"], 0, ""],
      ],
    },
  ],

  2: [
    {
      signals: [["by + …self", "بمفرده / بنفسه"], ["enjoy …self", "يستمتع"], ["hurt / cut / burn …self", "يؤذي نفسه"], ["teach …self", "يعلّم نفسه"]],
      steps: [
        "حدد الفاعل في الجملة.",
        "اختر الضمير الانعكاسي المطابق للفاعل (I ← myself, they ← themselves …).",
        "تأكد: مفرد ← self، جمع ← selves.",
        "لو الجملة فيها by قبل الفراغ ← معناها «وحده».",
      ],
      more: [
        ["I cut *myself* while I was cooking.", "جرحت نفسي وأنا أطبخ."],
        ["The cat cleaned *itself*.", "نظفت القطة نفسها."],
        ["Did you paint this picture *yourself*?", "هل رسمت هذه اللوحة بنفسك؟"],
        ["My grandma lives *by herself*.", "جدتي تعيش وحدها."],
        ["Children, help *yourselves* to juice!", "يا أطفال، تفضلوا العصير."],
        ["The astronauts prepared *themselves* for the launch.", "جهّز رواد الفضاء أنفسهم للإطلاق."],
      ],
      compare: {
        title: "Object pronouns vs Reflexive pronouns",
        head: ["Object (me, him …)", "Reflexive (myself, himself …)"],
        rows: [
          ["شخص آخر", "نفس الفاعل"],
          ["Ali hurt him. (شخص آخر)", "Ali hurt himself. (علي نفسه)"],
          ["She looked at her. (بنت أخرى)", "She looked at herself in the mirror."],
        ],
      },
      exam: [
        "لو الفاعل اسم (Mona) حوّله لضمير في رأسك (she) ثم اختر (herself).",
        "you قد تكون مفرد (yourself) أو جمع (yourselves) — ابحث عن كلمات مثل children أو guys.",
        "لا تكتب hisself أو theirselves أو ourself — كلها خطأ.",
      ],
      drills: {
        easy: [
          ["I made this cake ______.", "myself"],
          ["He looked at ______ in the mirror.", "himself"],
          ["She hurt ______.", "herself"],
          ["We enjoyed ______ at the party.", "ourselves"],
          ["They built the robot ______.", "themselves"],
        ],
        medium: [
          ["The dog is scratching ______.", "itself"],
          ["Sara, did you do your homework ______?", "yourself"],
          ["Boys, be careful! Don't hurt ______.", "yourselves"],
          ["My little brother can tie his shoes by ______.", "himself"],
          ["The door closes by ______.", "itself"],
        ],
        hard: [
          ["Correct: He taught hisself to play the guitar.", "He taught himself to play the guitar."],
          ["Correct: The girls enjoyed theirselves.", "The girls enjoyed themselves."],
          ["Rewrite: Nobody helped Omar. He did it alone. (by)", "Omar did it by himself."],
          ["Choose: Ali hurt (him / himself) – it was his own fault.", "himself"],
          ["Complete: Cassini destroyed ______ by crashing into Saturn.", "itself"],
        ],
      },
      mcq: [
        ["My sister made the dress ______.", ["himself", "herself", "itself", "myself"], 1, ""],
        ["Students, please introduce ______.", ["yourself", "yourselves", "themselves", "ourselves"], 1, "جمع ← yourselves."],
        ["The robot can charge ______.", ["itself", "himself", "themselves", "it"], 0, ""],
        ["I live by ______.", ["me", "myself", "mine", "my"], 1, ""],
        ["We taught ______ to swim.", ["ourself", "ourselves", "us", "themselves"], 1, ""],
        ["Omar and Ali hurt ______ playing football.", ["himself", "themselves", "theirselves", "itself"], 1, ""],
      ],
    },
    {
      signals: [["than", "من (مقارنة)"], ["much / a lot / a bit + comparative", "أكثر بكثير / قليلًا"], ["less", "أقل"], ["which is …?", "سؤال مقارنة"]],
      steps: [
        "لاحظ وجود than ← مقارنة بين شيئين.",
        "عدّ مقاطع الصفة: مقطع واحد ← er، أطول ← more/less.",
        "طبّق قواعد الكتابة: e ← r، ساكن-متحرك-ساكن ← ضاعف، y ← ier.",
        "تذكر الشاذ: good-better, bad-worse, far-farther.",
      ],
      more: [
        ["A cheetah is *faster than* a horse.", "الفهد أسرع من الحصان."],
        ["My bag is *heavier than* yours.", "حقيبتي أثقل من حقيبتك."],
        ["Science is *more interesting than* TV for me.", "العلوم أمتع من التلفزيون بالنسبة لي."],
        ["Mars is *much smaller than* Earth.", "المريخ أصغر بكثير من الأرض."],
        ["Today is *less hot than* yesterday.", "اليوم أقل حرارة من أمس."],
        ["Which is *bigger*, the sun or the moon?", "أيهما أكبر، الشمس أم القمر؟"],
      ],
      compare: {
        title: "Comparative vs Superlative (preview)",
        head: ["Comparative (2 things)", "Superlative (3+ things)"],
        rows: [
          ["bigger than", "the biggest"],
          ["more beautiful than", "the most beautiful"],
          ["better than", "the best"],
          ["Earth is bigger than Mars.", "Jupiter is the biggest planet."],
        ],
      },
      exam: [
        "أكثر الأخطاء: more + er معًا (more bigger) — ممنوع!",
        "انتبه لمضاعفة الحرف: big-bigger, hot-hotter, thin-thinner, fat-fatter, wet-wetter.",
        "في التحويل العكسي: A is bigger than B = B is smaller than A = B is less big than A.",
      ],
      drills: {
        easy: [
          ["tall → ______", "taller"],
          ["big → ______", "bigger"],
          ["easy → ______", "easier"],
          ["beautiful → ______", "more beautiful"],
          ["good → ______", "better"],
        ],
        medium: [
          ["A whale is ______ (heavy) than an elephant.", "heavier"],
          ["Winter is ______ (cold) than autumn.", "colder"],
          ["This test was ______ (bad) than the last one.", "worse"],
          ["Football is ______ (popular) than tennis in Egypt.", "more popular"],
          ["My house is ______ (far) from school than yours.", "farther / further"],
        ],
        hard: [
          ["Rewrite: Sara is older than Mona. (younger)", "Mona is younger than Sara."],
          ["Rewrite: A car is more expensive than a bike. (cheaper)", "A bike is cheaper than a car."],
          ["Correct: Jupiter is more bigger than Earth.", "Jupiter is bigger than Earth."],
          ["Correct: My handwriting is gooder than his.", "My handwriting is better than his."],
          ["Write a sentence comparing the sun and the moon.", "The sun is hotter and brighter than the moon."],
        ],
      },
      mcq: [
        ["A plane is ______ than a train.", ["fast", "faster", "more fast", "fastest"], 1, ""],
        ["This box is ______ than that one.", ["heavyer", "heavier", "more heavy", "heavy"], 1, "y ← ier."],
        ["Gold is ______ than silver.", ["expensiver", "more expensive", "expensive", "most expensive"], 1, ""],
        ["My cold is ______ today.", ["bad", "badder", "worse", "worst"], 2, ""],
        ["It's ______ hotter today than yesterday.", ["much", "more", "very", "most"], 0, "much لتقوية المقارنة."],
        ["Mona is ______ than her sister.", ["thiner", "thinner", "more thin", "thinnest"], 1, "نضاعف n."],
      ],
    },
  ],

  3: [
    {
      signals: [["ever", "سبق / في أي وقت (في السؤال)"], ["never", "لم يسبق أبدًا"], ["Have you …? / Has he …?", "بداية السؤال"], ["How many times …?", "كم مرة"]],
      steps: [
        "ابدأ بـ Have (للجمع وI/you) أو Has (للمفرد he/she/it).",
        "ضع الفاعل ثم ever.",
        "ضع التصريف الثالث V3 (راجع جدول الأفعال الشاذة).",
        "الإجابة القصيرة: Yes, I have / No, she hasn't.",
        "لو الإجابة فيها «متى» بالتحديد ← انتقل للماضي البسيط.",
      ],
      more: [
        ["*Have* you ever *eaten* sushi? – No, I *haven't*.", "هل سبق لك أكل السوشي؟ – لا."],
        ["*Has* your dad ever *flown* a plane?", "هل سبق لوالدك قيادة طائرة؟"],
        ["How many times *have* you *been* to Aswan? – Twice.", "كم مرة ذهبت لأسوان؟ – مرتين."],
        ["*Have* they ever *met* a famous person?", "هل سبق لهم مقابلة شخص مشهور؟"],
        ["*Has* she ever *won* a prize? – Yes, she *has*. She *won* one last year.", "هل سبق لها الفوز بجائزة؟ – نعم، فازت بواحدة العام الماضي."],
      ],
      compare: {
        title: "Irregular verbs you must know · أفعال شاذة لازم تتحفظ",
        head: ["Base", "V2", "V3"],
        rows: [
          ["do", "did", "done"], ["go", "went", "gone"], ["see", "saw", "seen"], ["eat", "ate", "eaten"],
          ["drink", "drank", "drunk"], ["swim", "swam", "swum"], ["write", "wrote", "written"], ["ride", "rode", "ridden"],
          ["fly", "flew", "flown"], ["take", "took", "taken"], ["break", "broke", "broken"], ["win", "won", "won"],
          ["meet", "met", "met"], ["buy", "bought", "bought"], ["make", "made", "made"], ["be", "was/were", "been"],
        ],
      },
      exam: [
        "سؤال «كوّن سؤالًا»: لو الإجابة Yes, I have ← السؤال يبدأ Have you ever …?",
        "لا تخلط بين Did you …? (ماضي بسيط) و Have you ever …? (خبرة).",
        "احفظ جدول الأفعال الشاذة جيدًا — هو مفتاح الدرجة.",
      ],
      drills: {
        easy: [
          ["______ you ever seen a camel?", "Have"],
          ["______ she ever ridden a horse?", "Has"],
          ["Have you ever ______ (eat) mango?", "eaten"],
          ["Has he ever ______ (be) to Luxor?", "been"],
          ["Have they ever ______ (win) a match? – Yes, they ______.", "won – have"],
        ],
        medium: [
          ["______ your parents ever ______ (fly) in a hot-air balloon?", "Have – flown"],
          ["______ Omar ever ______ (write) a story?", "Has – written"],
          ["Have you ever broken your arm? – No, I ______.", "haven't"],
          ["Has the robot ever ______ (make) a mistake?", "made"],
          ["How many times ______ you ______ (visit) the museum?", "have – visited"],
        ],
        hard: [
          ["Make a question: (you / ever / swim / in the Red Sea)", "Have you ever swum in the Red Sea?"],
          ["Ask about the answer: Yes, she has. She has used a drone.", "Has she ever used a drone?"],
          ["Correct: Have you ever went to Cairo Tower?", "Have you ever been to Cairo Tower?"],
          ["Correct: Did you ever seen a shooting star?", "Have you ever seen a shooting star?"],
          ["Answer about you: Have you ever made a video?", "Model: Yes, I have. I made one about my cat. / No, I haven't."],
        ],
      },
      mcq: [
        ["Have you ever ______ a horse?", ["rode", "ride", "ridden", "riding"], 2, ""],
        ["______ Mona ever been to Paris?", ["Have", "Has", "Did", "Is"], 1, ""],
        ["Has he ever won a medal? – No, he ______.", ["didn't", "hasn't", "haven't", "doesn't"], 1, ""],
        ["Have they ever ______ in the sea?", ["swam", "swum", "swim", "swims"], 1, ""],
        ["Have you ever ______ a famous actor?", ["met", "meet", "meeted", "meets"], 0, ""],
        ["Have you ever ______ to Aswan?", ["gone", "been", "go", "went"], 1, "خبرة سفر وعودة ← been."],
      ],
    },
    {
      signals: [["used to", "كان (عادة قديمة)"], ["didn't use to", "لم يكن"], ["when I was young / little", "عندما كنت صغيرًا"], ["but now …", "لكن الآن"]],
      steps: [
        "تأكد أن الشيء كان يحدث في الماضي وانتهى.",
        "المثبت: used to + مصدر.",
        "المنفي: didn't use to + مصدر (بدون d).",
        "السؤال: Did + فاعل + use to + مصدر؟",
      ],
      more: [
        ["I *used to* sleep with the light on.", "كنت أنام والنور مضاء."],
        ["My mom *used to* have long hair.", "كان شعر أمي طويلًا."],
        ["We *didn't use to* live in Cairo.", "لم نكن نعيش في القاهرة."],
        ["*Did* your grandpa *use to* ride a bike to work?", "هل كان جدك يركب دراجة للعمل؟"],
        ["There *used to* be a big tree here.", "كانت هنا شجرة كبيرة."],
        ["Phones *used to* be big. Now they are small.", "كانت الهواتف كبيرة. الآن صغيرة."],
      ],
      compare: {
        title: "used to vs Past Simple",
        head: ["used to (عادة متكررة انتهت)", "Past Simple (مرة واحدة / وقت محدد)"],
        rows: [
          ["I used to play football every day.", "I played football yesterday."],
          ["لا تأتي مع وقت محدد واحد", "تأتي مع yesterday / last week / in 2019"],
          ["She used to live in Alex. (for years)", "She moved to Cairo in 2020."],
        ],
      },
      exam: [
        "التحويل الشائع: … in the past, but … doesn't now ← … used to …",
        "التحويل: … didn't … when he was young ← … didn't use to …",
        "لا تستخدم used to مع وقت محدد مثل yesterday.",
      ],
      drills: {
        easy: [
          ["I ______ (play) with dolls when I was five.", "used to play"],
          ["He ______ (not / like) fish.", "didn't use to like"],
          ["______ you ______ (live) in Alex?", "Did – use to live"],
          ["My dad ______ (have) a beard.", "used to have"],
          ["People ______ (not / have) the Internet.", "didn't use to have"],
        ],
        medium: [
          ["There ______ (be) a cinema in our street.", "used to be"],
          ["We ______ (go) to the beach every summer, but now we don't.", "used to go"],
          ["My sister ______ (not / be) afraid of cats.", "didn't use to be"],
          ["What ______ you ______ (eat) for breakfast when you were little?", "did – use to eat"],
          ["Grandma ______ (write) letters to her friends.", "used to write"],
        ],
        hard: [
          ["Rewrite: My uncle smoked in the past, but he doesn't now. (used to)", "My uncle used to smoke."],
          ["Rewrite: She didn't wear glasses when she was young. (use to)", "She didn't use to wear glasses."],
          ["Correct: Did you used to watch cartoons?", "Did you use to watch cartoons?"],
          ["Correct: I used to visited my grandma every Friday.", "I used to visit my grandma every Friday."],
          ["Write about you: two things you used to do.", "Model: I used to cry a lot and I used to sleep in the afternoon."],
        ],
      },
      mcq: [
        ["She ______ be shy, but now she's very friendly.", ["use to", "used to", "uses to", "using to"], 1, ""],
        ["Did they ______ live here?", ["used to", "use to", "uses to", "using"], 1, ""],
        ["I didn't ______ like milk.", ["used to", "use to", "used", "using to"], 1, ""],
        ["There ______ to be a park here.", ["use", "used", "uses", "using"], 1, ""],
        ["My grandpa used to ______ a bike.", ["ride", "rode", "riding", "ridden"], 0, ""],
        ["I ______ to school yesterday by bus.", ["used to go", "went", "use to go", "was go"], 1, "yesterday ← ماضي بسيط."],
      ],
    },
  ],

  4: [
    {
      signals: [["ever", "في السؤال"], ["never", "في المثبت بمعنى منفي"], ["before", "من قبل (آخر الجملة)"], ["in my life", "في حياتي"]],
      steps: [
        "سؤال؟ ← Have/Has + فاعل + ever + V3.",
        "نفي بـ never ← فاعل + have/has + never + V3 (بدون not).",
        "اختر has مع المفرد و have مع الجمع.",
      ],
      more: [
        ["I *have never seen* the sea.", "لم يسبق لي أن رأيت البحر."],
        ["*Have* you *ever rehearsed* for a play?", "هل سبق لك التدرب لمسرحية؟"],
        ["She *has never collected* stickers.", "لم يسبق لها جمع الملصقات."],
        ["It's the best film I *have ever seen*.", "إنه أفضل فيلم رأيته في حياتي."],
        ["We *have never played* this board game before.", "لم نلعب هذه اللعبة من قبل."],
      ],
      compare: {
        title: "never vs not … ever",
        head: ["never", "not … ever"],
        rows: [
          ["I have never been to Japan.", "I haven't ever been to Japan."],
          ["المعنى واحد", "never أقوى وأشهر في الامتحانات"],
          ["✗ I haven't never …", "لا نجمع نفيين"],
        ],
      },
      exam: [
        "أسلوب التفضيل + ever: It's the most … I have ever … (مهم جدًا في الامتحانات).",
        "never تأتي في جملة مثبتة الشكل: I have never … (لا تضع haven't).",
        "This is the first time + Present Perfect: This is the first time I have eaten sushi = I have never eaten sushi before.",
      ],
      drills: {
        easy: [
          ["Have you ______ made origami? (ever / never)", "ever"],
          ["I have ______ been on a plane. (ever / never)", "never"],
          ["She has never ______ (write) a blog.", "written"],
          ["______ they ever acted in a play?", "Have"],
          ["He ______ never seen snow.", "has"],
        ],
        medium: [
          ["This is the best book I have ______ (ever / never) read.", "ever"],
          ["My grandma ______ (never / use) a computer.", "has never used"],
          ["______ you ever ______ (upload) a video?", "Have – uploaded"],
          ["We ______ (never / try) Indian food.", "have never tried"],
          ["Has your class ever ______ (go) to the theater?", "been / gone"],
        ],
        hard: [
          ["Rewrite: This is the first time I have played chess. (never)", "I have never played chess before."],
          ["Rewrite: I haven't ever visited Siwa. (never)", "I have never visited Siwa."],
          ["Correct: She hasn't never seen a vlog.", "She has never seen a vlog."],
          ["Complete: It's the most delicious cake I ______.", "have ever eaten"],
          ["Answer: Have you ever been in a school play?", "Model: Yes, I have. I was a tree! / No, I haven't."],
        ],
      },
      mcq: [
        ["I have ______ eaten snails.", ["ever", "never", "yet", "already"], 1, ""],
        ["Has she ______ visited Luxor?", ["never", "ever", "yet", "just"], 1, ""],
        ["It's the best game I have ______ played.", ["never", "ever", "yet", "just"], 1, ""],
        ["They have never ______ a board game.", ["play", "played", "playing", "plays"], 1, ""],
        ["He ______ never been abroad.", ["have", "has", "is", "did"], 1, ""],
        ["This is the first time I ______ a vlog.", ["made", "have made", "make", "making"], 1, ""],
      ],
    },
    {
      signals: [["just", "للتو (في المنتصف)"], ["already", "بالفعل (في المنتصف)"], ["yet", "بعد / حتى الآن (في الآخر، نفي وسؤال)"], ["still", "ما زال (للمقارنة: I still haven't …)"]],
      steps: [
        "حدد نوع الجملة: مثبتة / منفية / سؤال.",
        "مثبتة ← just (حدث الآن) أو already (أسرع من المتوقع)، بين have و V3.",
        "منفية أو سؤال ← yet في آخر الجملة.",
        "تأكد من V3 الصحيح.",
      ],
      more: [
        ["I*'ve just* had lunch, so I'm not hungry.", "لقد تغديت للتو، لذا لست جائعًا."],
        ["Has the film started *yet*? – Yes, it has *already* started.", "هل بدأ الفيلم؟ – نعم، بدأ بالفعل."],
        ["We *haven't* finished our project *yet*.", "لم ننهِ مشروعنا بعد."],
        ["She*'s already* read all the stories in this book.", "لقد قرأت كل القصص بالفعل."],
        ["The bus *has just* left. We'll take the next one.", "الحافلة غادرت للتو. سنأخذ التالية."],
      ],
      compare: {
        title: "just / already / yet at a glance",
        head: ["Word", "Meaning", "Sentence", "Position"],
        rows: [
          ["just", "منذ لحظات", "✓", "have + just + V3"],
          ["already", "قبل المتوقع", "✓ (و? للدهشة)", "have + already + V3"],
          ["yet", "حتى الآن", "✗ و ?", "آخر الجملة"],
        ],
      },
      exam: [
        "التحويل: I finished a minute ago ← I have just finished.",
        "التحويل: I still haven't … ← I haven't … yet.",
        "لا تستخدم yet في جملة مثبتة، ولا just مع ago.",
      ],
      drills: {
        easy: [
          ["I've ______ finished. (just / yet)", "just"],
          ["Have you eaten ______? (already / yet)", "yet"],
          ["She hasn't called ______.", "yet"],
          ["We've ______ seen this film. (already / yet)", "already"],
          ["The show has ______ started. Be quiet! (just / yet)", "just"],
        ],
        medium: [
          ["He ______ (not / upload) the photos yet.", "hasn't uploaded"],
          ["______ you ______ (do) your homework yet?", "Have – done"],
          ["They ______ (already / finish) the puzzle.", "have already finished"],
          ["I ______ (just / clean) my room.", "have just cleaned"],
          ["The guests ______ (not / arrive) yet.", "haven't arrived"],
        ],
        hard: [
          ["Rewrite: She cleaned her room two minutes ago. (just)", "She has just cleaned her room."],
          ["Rewrite: I still haven't read the book. (yet)", "I haven't read the book yet."],
          ["Correct: I have finished yet my homework.", "I have already finished my homework."],
          ["Correct: Have you seen yet the new vlog?", "Have you seen the new vlog yet?"],
          ["Answer with already: Do you want to watch this film?", "No, thanks. I've already seen it."],
        ],
      },
      mcq: [
        ["Has the bus arrived ______?", ["just", "already", "yet", "ever"], 2, ""],
        ["I've ______ cleaned my room. Look!", ["yet", "just", "ever", "never"], 1, ""],
        ["They haven't decided ______.", ["already", "just", "yet", "never"], 2, ""],
        ["She has ______ read that book twice.", ["yet", "already", "ever", "never"], 1, ""],
        ["We've just ______ dinner.", ["have", "had", "having", "has"], 1, "V3 of have = had."],
        ["Which is correct?", ["I've yet finished.", "I've finished yet.", "I haven't finished yet.", "I haven't yet finished it already."], 2, ""],
      ],
    },
  ],

  5: [
    {
      signals: [["How long …?", "منذ متى"], ["for", "لمدة"], ["since", "منذ (نقطة بداية)"], ["all my life", "طوال حياتي"]],
      steps: [
        "السؤال: How long + have/has + فاعل + V3 …?",
        "الإجابة بالمدة ← for + (two days, a week, ten years …).",
        "الإجابة بنقطة البداية ← since + (Monday, 2019, I was six …).",
      ],
      more: [
        ["*How long have* you *had* your cat? – *For* two years.", "منذ متى عندك قطتك؟ – منذ سنتين."],
        ["*How long has* he *known* his teacher? – *Since* September.", "منذ متى يعرف معلمه؟ – منذ سبتمبر."],
        ["I*'ve been* in this school *since* I was six.", "أنا في هذه المدرسة منذ كنت في السادسة."],
        ["They *have lived* next door *for* a long time.", "يعيشون بجوارنا منذ وقت طويل."],
        ["She *hasn't seen* her cousin *since* last summer.", "لم ترَ ابن عمها منذ الصيف الماضي."],
      ],
      compare: {
        title: "for or since? quick list",
        head: ["for", "since"],
        rows: [
          ["ten minutes", "10 o'clock"], ["three days", "Sunday"], ["two weeks", "last week"],
          ["six months", "March"], ["five years", "2020"], ["ages / a long time", "I was a baby"],
        ],
      },
      exam: [
        "أشهر تحويل: I started … ago ← I have … for … / I started … in 2019 ← I have … since 2019.",
        "If the verb is buy/start/meet (لحظي) حوّله لفعل مستمر: buy → have, meet → know, start school → be at school.",
        "How long سؤالها دائمًا عن المدة، وإجابتها for أو since.",
      ],
      drills: {
        easy: [
          ["for or since: ______ two hours", "for"],
          ["for or since: ______ Monday", "since"],
          ["for or since: ______ 2015", "since"],
          ["for or since: ______ a week", "for"],
          ["for or since: ______ I was five", "since"],
        ],
        medium: [
          ["How long ______ you ______ (live) here?", "have – lived"],
          ["She ______ (know) Hana since Grade 1.", "has known"],
          ["We ______ (have) our car for six years.", "have had"],
          ["How long ______ your brother ______ (be) a doctor?", "has – been"],
          ["I ______ (not / see) him since last Friday.", "haven't seen"],
        ],
        hard: [
          ["Rewrite: I met my best friend three years ago. (known … for)", "I have known my best friend for three years."],
          ["Rewrite: He bought his phone in 2023. (had … since)", "He has had his phone since 2023."],
          ["Ask about the underlined: They have lived here *for ten years*.", "How long have they lived here?"],
          ["Correct: I have studied English since four years.", "I have studied English for four years."],
          ["Correct: How long do you have your bike?", "How long have you had your bike?"],
        ],
      },
      mcq: [
        ["How long ______ she worked here?", ["did", "has", "have", "does"], 1, ""],
        ["I've had this bag ______ last year.", ["for", "since", "ago", "from"], 1, ""],
        ["We've waited ______ an hour.", ["since", "for", "ago", "yet"], 1, ""],
        ["How long have you ______ your neighbor?", ["know", "knew", "known", "knowing"], 2, ""],
        ["He hasn't eaten ______ breakfast.", ["for", "since", "ago", "yet"], 1, ""],
        ["I met him two years ago. = I've known him ______ two years.", ["since", "for", "ago", "in"], 1, ""],
      ],
    },
    {
      signals: [["yesterday, last …, ago, in 2010, when?", "ماضي بسيط"], ["for, since, ever, never, just, already, yet, How long", "مضارع تام"]],
      steps: [
        "ابحث عن كلمة الوقت في الجملة.",
        "لو وقت منتهٍ ومحدد ← الماضي البسيط V2.",
        "لو الحدث مستمر حتى الآن أو خبرة بدون وقت ← have/has + V3.",
        "When? ← ماضي بسيط. How long? ← مضارع تام.",
      ],
      more: [
        ["I *lost* my keys yesterday. (finished)", "فقدت مفاتيحي أمس."],
        ["I *have lost* my keys. I can't find them! (result now)", "فقدت مفاتيحي (وما زلت لا أجدها)."],
        ["She *has been* to Aswan twice. She *went* there last in 2022.", "ذهبت لأسوان مرتين. آخر مرة في 2022."],
        ["We *moved* here in 2018, so we *have lived* here for eight years.", "انتقلنا هنا في 2018، فنحن نعيش هنا منذ ثماني سنوات."],
        ["When *did* you *start* piano? – I *started* when I was seven.", "متى بدأت البيانو؟ – بدأت في السابعة."],
      ],
      compare: {
        title: "Signal words · كلمات دالة",
        head: ["Past Simple", "Present Perfect"],
        rows: [
          ["yesterday", "for"], ["last week / month / year", "since"], ["… ago", "ever / never"],
          ["in 2010", "just / already / yet"], ["When …?", "How long …?"], ["when I was young", "so far / recently"],
        ],
      },
      exam: [
        "ago = ماضي بسيط دائمًا، since = مضارع تام دائمًا.",
        "في القصص المتتالية (أحداث انتهت) استخدم الماضي البسيط.",
        "لو الشخص مات أو الحدث انتهى تمامًا ← ماضي بسيط: Mary Anning found many fossils.",
      ],
      drills: {
        easy: [
          ["I ______ (visit) my grandma last Friday.", "visited"],
          ["She ______ (live) here since 2019.", "has lived"],
          ["We ______ (go) to the zoo two days ago.", "went"],
          ["They ______ (be) friends for ten years.", "have been"],
          ["He ______ (buy) a new phone yesterday.", "bought"],
        ],
        medium: [
          ["When ______ you ______ (start) school?", "did – start"],
          ["I ______ (never / see) a real mosaic.", "have never seen"],
          ["Mary Anning ______ (find) the skeleton in 1811.", "found"],
          ["My dad ______ (work) at this company for 15 years.", "has worked"],
          ["How long ______ you ______ (know) Ahmed?", "have – known"],
        ],
        hard: [
          ["Correct: I have seen him yesterday.", "I saw him yesterday."],
          ["Correct: She lives here since 2020.", "She has lived here since 2020."],
          ["Rewrite: We started learning Arabic six years ago. (for)", "We have learned Arabic for six years."],
          ["Rewrite: She has been a teacher since 2015. (became … in)", "She became a teacher in 2015."],
          ["Ask about the underlined: I visited the museum *last week*.", "When did you visit the museum?"],
        ],
      },
      mcq: [
        ["I ______ him two days ago.", ["have met", "met", "meet", "has met"], 1, ""],
        ["She ______ here since 2015.", ["lived", "has lived", "lives", "is living"], 1, ""],
        ["When ______ you buy that bag?", ["have", "did", "has", "do"], 1, ""],
        ["We ______ never been to Siwa.", ["did", "have", "were", "had"], 1, ""],
        ["The explorers ______ America in 1492.", ["have reached", "reached", "reach", "has reached"], 1, ""],
        ["I ______ my homework. Can I go out now?", ["did finish", "have finished", "finish", "finishing"], 1, "نتيجة في الحاضر ← مضارع تام."],
      ],
    },
  ],
}
