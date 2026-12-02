// School Sheet – Grade 5 Cambridge Sheet, 1st Term (Units 1–4) with model answers.
// Section types:
//  { h }                                   heading
//  { t:'mcq', title, items:[[q,[a,b,c,d],i]] }
//  { t:'qa', title, box?, items:[[q,a]] }
//  { t:'read', title, heading, text, mcq:[...], qa:[[q,a]] }
//  { t:'cloze', title, box, text, answers:[] }
//  { t:'write', title, prompt, words, model }
//  { t:'listen', title, text, qa:[[q,a]] }
//  { t:'note', title, lines:[] }

const L1 = "Feelings and emotions are like the different colors of our hearts. They can make us feel happy, excited, sad, or even angry. Sometimes, our feelings can be really strong, and other times they can be more gentle. Our feelings help us understand ourselves and the people around us better. It's important to know and talk about our feelings because it helps us grow and have good relationships with others. By learning how to handle our feelings in a positive way, we can face challenges and be true to ourselves."
const L2 = "Biking Around Space. Hello! My name is Io. Yesterday, I had a geography test. I got a bad grade because I did not study enough. I was worried about my dad. After school, I went on a trip with my dog, Albiorix. We rode my space bike around Saturn. Albiorix liked to float in space. On our trip, Albiorix asked about Earth. I told him that many people moved from Earth to other planets and moons. Later, we visited Earth. It did not look blue and green. It looked dry and brown. When I got home, my dad talked to me. He told me to study harder and not give up. He said he would help me learn geography. I felt happy. I told my dad, “When I grow up, I want to be a space explorer.”"
const L3 = "Did you know that airplane pilots already learn how to fly planes with video games? That's right! They play and play, and this way, they practice how to take off and land the airplane. Now, experts are testing how video games can help us with other subjects. In the test, students play a popular video game. But the game has been changed to include lots of information about science. In the game world, students have to build things and explore. They work together. They learn science as they are playing the game."
const L4 = "Last Saturday, Sara went to the park with her best friend. They played football and rode their bikes. After that, they had a picnic under a big tree. Sara ate a cheese sandwich and drank apple juice. The weather was sunny and warm. They were very happy and went home on Sunday."

export const sheet = {
 "1": [
  {
   "h": "General Exercises (1)"
  },
  {
   "t": "mcq",
   "title": "Choose the correct answer from a, b, c or d:",
   "items": [
    [
     "When you are happy, you usually ______.",
     [
      "stomp your feet",
      "smile",
      "annoy",
      "upset"
     ],
     1
    ],
    [
     "If you make a mistake, you should ______.",
     [
      "apologize",
      "smile",
      "drive someone crazy",
      "shake"
     ],
     0
    ],
    [
     "She was ______ because her friend didn't call her.",
     [
      "upset",
      "calm",
      "tough",
      "strict"
     ],
     0
    ],
    [
     "When you are cold, your body might ______.",
     [
      "shake",
      "smile",
      "apologize",
      "afford"
     ],
     0
    ],
    [
     "When you are angry, you might ______.",
     [
      "stomp your feet",
      "smile",
      "apologize",
      "launch"
     ],
     0
    ],
    [
     "When the weather is very hot, people usually ______.",
     [
      "sweat",
      "tantrum",
      "hug",
      "pout"
     ],
     0
    ],
    [
     "When children are angry, they sometimes ______.",
     [
      "pout",
      "preserve",
      "sweat",
      "store"
     ],
     0
    ],
    [
     "When you meet a close friend, you might give them a ______.",
     [
      "hug",
      "pout",
      "scream",
      "sweat"
     ],
     0
    ],
    [
     "The teacher was ______ when the students didn't listen.",
     [
      "happy",
      "proud",
      "kind",
      "annoyed"
     ],
     3
    ],
    [
     "Loud noises can ______.",
     [
      "drive someone crazy",
      "smile",
      "apologize",
      "hug"
     ],
     0
    ],
    [
     "The little boy ______ his foot and refuses to take his medicine.",
     [
      "drives someone crazy",
      "smiles",
      "stomps",
      "hugs"
     ],
     2
    ],
    [
     "I sincerely ______ for the enormous delay in delivery.",
     [
      "hug",
      "smile",
      "sweat",
      "apologize"
     ],
     3
    ],
    [
     "We love our two-year-old girl, but sometimes she ______.",
     [
      "hugs",
      "drives us crazy",
      "buys",
      "pulls"
     ],
     1
    ],
    [
     "I'm very ______ to have been involved in this project.",
     [
      "kind",
      "brave",
      "polite",
      "proud"
     ],
     3
    ],
    [
     "She was so ______, she wouldn't even wave goodbye to us.",
     [
      "honest",
      "brave",
      "annoyed",
      "polite"
     ],
     2
    ],
    [
     "Shady had a/an ______ in the shop because I wouldn't buy him any sweets.",
     [
      "accident",
      "tantrum",
      "advice",
      "amount"
     ],
     1
    ],
    [
     "______. It's nothing to get excited about!",
     [
      "Calm down",
      "Hug",
      "Smile",
      "Shake"
     ],
     0
    ],
    [
     "Salma always ______ if she doesn't get what she wants.",
     [
      "hugs",
      "pouts",
      "calms down",
      "smiles"
     ],
     1
    ],
    [
     "I was so angry I wanted to ______.",
     [
      "hug",
      "drive",
      "smile",
      "scream"
     ],
     3
    ],
    [
     "They ______ each other when they met at the station.",
     [
      "hugged",
      "screamed",
      "left",
      "stomped"
     ],
     0
    ]
   ]
  },
  {
   "t": "read",
   "title": "Read the text and answer the questions:",
   "heading": "Jealousy",
   "text": "Jealousy is a negative feeling you have about someone. You feel jealous because they have something that you don't. You might be jealous of a friend who has a cool new bike, or your classmate who wins the spelling bee. Sometimes kids get jealous of a brother or sister who is getting special attention from their parents. These situations can feel unfair and can make you angry or upset. The writer William Shakespeare called jealousy the “green-eyed monster” because it can make us behave badly and hurt people.",
   "mcq": [
    [
     "You might feel jealous of a friend ______.",
     [
      "because they have something you don't",
      "because they are angry",
      "because they are upset",
      "because they smile a lot"
     ],
     0
    ],
    [
     "Jealousy can make people feel ______.",
     [
      "happy and relaxed",
      "angry or upset",
      "excited and proud",
      "thankful and kind"
     ],
     1
    ],
    [
     "______ called jealousy the “green-eyed monster”.",
     [
      "A scientist",
      "A parent",
      "William Shakespeare",
      "A teacher"
     ],
     2
    ]
   ],
   "qa": [
    [
     "What is jealousy?",
     "Jealousy is a negative feeling you have about someone because they have something that you don't."
    ],
    [
     "How might jealousy affect friendship?",
     "It can make us angry or upset with our friend, so we may behave badly and hurt them."
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Read and reorder to make correct sentences:",
   "items": [
    [
     "feelings – do – we – How – express?",
     "How do we express feelings?"
    ],
    [
     "negative – is – feeling – about – Jealousy – someone – a – you – have.",
     "Jealousy is a negative feeling you have about someone."
    ],
    [
     "body – when – strong – What – to – I – emotions – happens – my – have?",
     "What happens to my body when I have strong emotions?"
    ],
    [
     "can – only – people – laugh – you – with – know – You.",
     "You can only laugh with people you know."
    ],
    [
     "hands – When – nervous, – sometimes – I – shake – get – my.",
     "When I get nervous, sometimes my hands shake."
    ],
    [
     "thinks – still – when – about – It – upsets – he – him – the accident.",
     "It still upsets him when he thinks about the accident."
    ],
    [
     "you – What – when – feel – do – you – nervous – do?",
     "What do you do when you feel nervous?"
    ],
    [
     "arrived – while – were watching – I – My friend – TV – we.",
     "My friend arrived while we were watching TV."
    ],
    [
     "was – While – heard – I – a loud – studying, – I – noise – the – outside – house.",
     "While I was studying, I heard a loud noise outside the house."
    ],
    [
     "sleeping – rang – I – The telephone – while – was.",
     "The telephone rang while I was sleeping."
    ]
   ]
  },
  {
   "t": "write",
   "title": "Write a paragraph of (50) words:",
   "prompt": "How do we express feelings?",
   "words": "smile – annoyed – nervous – apologize",
   "model": "We express our feelings in many ways. When I am happy, I smile and laugh with my friends. When my little brother takes my things, I feel annoyed, but I try to stay calm. Before exams, I feel nervous and my hands shake. If I make a mistake, I apologize. It is important to talk about our feelings."
  },
  {
   "h": "General Exercises (2)"
  },
  {
   "t": "mcq",
   "title": "Choose the correct answer from a, b, c or d:",
   "items": [
    [
     "I was watching TV when my brother ______ home.",
     [
      "comes",
      "came",
      "was coming",
      "coming"
     ],
     1
    ],
    [
     "While we ______ dinner, the phone rang.",
     [
      "was having",
      "had",
      "were having",
      "has"
     ],
     2
    ],
    [
     "While she ______, the teacher entered the class.",
     [
      "was talking",
      "talked",
      "talks",
      "was talked"
     ],
     0
    ],
    [
     "While they were playing football, it suddenly ______ to rain.",
     [
      "was starting",
      "started",
      "start",
      "was started"
     ],
     1
    ],
    [
     "While I ______ to school, I met my friend in the street.",
     [
      "went",
      "was going",
      "go",
      "was gone"
     ],
     1
    ],
    [
     "While the students were sitting quietly, the fire alarm ______.",
     [
      "was ringing",
      "ring",
      "rang",
      "rings"
     ],
     2
    ],
    [
     "While I ______ my homework, my mother cooked dinner.",
     [
      "did",
      "was doing",
      "do",
      "done"
     ],
     1
    ],
    [
     "While he ______ the newspaper, his phone rang.",
     [
      "was reading",
      "read",
      "reads",
      "rode"
     ],
     0
    ],
    [
     "We met an old friend ______ we were walking in the park.",
     [
      "after",
      "so",
      "while",
      "because"
     ],
     2
    ],
    [
     "While my mother was cooking, her friends ______.",
     [
      "were coming",
      "came",
      "was coming",
      "come"
     ],
     1
    ],
    [
     "While she ______, the doorbell rang and woke her up.",
     [
      "slept",
      "was sleeping",
      "sleeps",
      "is sleeping"
     ],
     1
    ],
    [
     "My brother ______ his finger while he was chopping vegetables.",
     [
      "was cutting",
      "cut",
      "cuts",
      "is cutting"
     ],
     1
    ],
    [
     "While I ______ to school this morning, it started to rain.",
     [
      "were walking",
      "walked",
      "was walking",
      "walk"
     ],
     2
    ],
    [
     "While we ______ to my grandparents' house, the car broke down.",
     [
      "were traveling",
      "traveled",
      "traveling",
      "travel"
     ],
     0
    ],
    [
     "I ______ a new hat while I was shopping with my friend.",
     [
      "buy",
      "bought",
      "buying",
      "were buying"
     ],
     1
    ],
    [
     "I finished my book while I ______ on the train to London.",
     [
      "was traveling",
      "traveled",
      "travel",
      "traveling"
     ],
     0
    ],
    [
     "Sara ______ her smartphone while she was shopping.",
     [
      "was losing",
      "lost",
      "loses",
      "were losing"
     ],
     1
    ],
    [
     "She noticed her old teacher across the road while she ______ for the bus.",
     [
      "were waiting",
      "was waiting",
      "waited",
      "wait"
     ],
     1
    ],
    [
     "While we ______ about him, he walked into the room.",
     [
      "were talking",
      "was talking",
      "talking",
      "talk"
     ],
     0
    ],
    [
     "My friend texted me while I ______ to my favorite song.",
     [
      "were listening",
      "listened",
      "was listening",
      "listen"
     ],
     2
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Read and reorder to make correct sentences:",
   "items": [
    [
     "walking – started – while – I – was – home – It – rain – to.",
     "It started to rain while I was walking home."
    ],
    [
     "went – The – while – watching – off – they – lights – TV – were.",
     "The lights went off while they were watching TV."
    ],
    [
     "was – her – while – tidying – room – she – photo – found – She – an old.",
     "She found an old photo while she was tidying her room."
    ],
    [
     "was – the – While – car – , his friend – washing – arrived – he.",
     "While he was washing the car, his friend arrived."
    ],
    [
     "money – his – while – in – was – some – car – it – found – He – cleaning – he.",
     "He found some money in his car while he was cleaning it."
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Rewrite the following sentences (while):",
   "items": [
    [
     "I watched TV. My father came home. (While)",
     "While I was watching TV, my father came home."
    ],
    [
     "We had dinner. The bell rang. (while)",
     "The bell rang while we were having dinner."
    ],
    [
     "He talked with his friend. The teacher entered the class. (While)",
     "While he was talking with his friend, the teacher entered the class."
    ],
    [
     "They played in the street. It started to rain. (while)",
     "It started to rain while they were playing in the street."
    ],
    [
     "I went to school. I saw my friend. (While)",
     "While I was going to school, I saw my friend."
    ],
    [
     "The students sat quietly. The fire alarm rang. (While)",
     "While the students were sitting quietly, the fire alarm rang."
    ],
    [
     "I did my homework. My friend knocked on the door. (while)",
     "My friend knocked on the door while I was doing my homework."
    ]
   ]
  },
  {
   "h": "General Exercises (3)"
  },
  {
   "t": "mcq",
   "title": "Choose the correct answer from a, b, c or d:",
   "items": [
    [
     "When I forgot my lines on stage, I felt very ______.",
     [
      "lucky",
      "embarrassed",
      "relieved",
      "strict"
     ],
     1
    ],
    [
     "It is important to ______ the teacher's instructions carefully.",
     [
      "follow",
      "stand out",
      "fill",
      "display"
     ],
     0
    ],
    [
     "The exam was really ______ for all the students.",
     [
      "stressful",
      "lucky",
      "shy",
      "relieved"
     ],
     0
    ],
    [
     "He was the only one wearing bright colors, so he really ______ in the crowd.",
     [
      "smile",
      "lost",
      "stand out",
      "follow"
     ],
     2
    ],
    [
     "You need a lot of ______ to speak in front of a large audience.",
     [
      "courage",
      "stress",
      "anger",
      "shyness"
     ],
     0
    ],
    [
     "The child looked ______ in the supermarket because he couldn't find his parents.",
     [
      "strict",
      "lost",
      "lucky",
      "courage"
     ],
     1
    ],
    [
     "My teacher is very ______; she doesn't allow us to be late.",
     [
      "strict",
      "lucky",
      "relieved",
      "shy"
     ],
     0
    ],
    [
     "After the difficult test was over, the students felt ______.",
     [
      "relieved",
      "stressed",
      "lost",
      "embarrassed"
     ],
     0
    ],
    [
     "She is too ______ to talk to new people at the party.",
     [
      "shy",
      "strict",
      "lucky",
      "stressful"
     ],
     0
    ],
    [
     "I found some money on the ground today; I felt really ______.",
     [
      "lost",
      "lucky",
      "shy",
      "stressed"
     ],
     1
    ],
    [
     "I was too ______ to admit that I was scared.",
     [
      "lost",
      "embarrassed",
      "shy",
      "stressed"
     ],
     1
    ],
    [
     "The black lettering really ______ on that orange background.",
     [
      "lose",
      "stands out",
      "embarrass",
      "stress"
     ],
     1
    ],
    [
     "He was ______ to see Jasmine reach the other side of the river safely.",
     [
      "lost",
      "stressed",
      "shy",
      "relieved"
     ],
     3
    ],
    [
     "My parents were very ______ with me when I was young.",
     [
      "strict",
      "lucky",
      "embarrassed",
      "stressed"
     ],
     0
    ],
    [
     "People should have the ______ to stand up for their beliefs.",
     [
      "luck",
      "courage",
      "stress",
      "worry"
     ],
     1
    ],
    [
     "I am ______ to meet her.",
     [
      "exciting",
      "excited",
      "brave",
      "worried"
     ],
     1
    ],
    [
     "The trip was very ______.",
     [
      "interested",
      "astonished",
      "interesting",
      "worried"
     ],
     2
    ],
    [
     "That music is really ______.",
     [
      "stressed",
      "annoying",
      "interested",
      "annoyed"
     ],
     1
    ],
    [
     "They were ______ after the match.",
     [
      "tired",
      "exhausting",
      "worrying",
      "tiring"
     ],
     0
    ],
    [
     "Are you ______ in English?",
     [
      "interesting",
      "brave",
      "stress",
      "interested"
     ],
     3
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Read and reorder to make correct sentences:",
   "items": [
    [
     "family – moved – new – town – a – Olivia's – has – to.",
     "Olivia's family has moved to a new town."
    ],
    [
     "they – The girls – that – were – found out – class – in – the same.",
     "The girls found out that they were in the same class."
    ],
    [
     "the – boy – ran off – who – That's – I – asked – help – for – him – when.",
     "That's the boy who ran off when I asked him for help."
    ],
    [
     "I – new – When – meet – feel – people, – I – nervous – shy – and.",
     "When I meet new people, I feel nervous and shy."
    ],
    [
     "always – a long – after – day – bath – takes – My mom – a – stressful.",
     "My mom always takes a long bath after a stressful day."
    ]
   ]
  },
  {
   "t": "read",
   "title": "Read the text and answer the questions:",
   "heading": "Ricky the Hero",
   "text": "Ricky was in fourth grade. He was very shy and had no friends. One day, Ricky's class went to the park. All the other kids went on boats in the lake. Ricky sat alone on a bench watching the kids having fun. He felt sad. “I'm not good at anything,” he thought. Suddenly, Ricky heard a splash and lots of shouting. A kid had fallen out of his boat and was in the water. He couldn't swim! Ricky ran over to the edge of the lake. He had learned how to swim when he was very young. He was a strong swimmer and knew he could get close enough to the kid to get him a life preserver. Ricky dove into the lake as his teacher threw a life preserver to him. He swam out quickly toward the drowning kid and reached him with the life preserver just in time! When Ricky got out of the water, everyone was clapping. “What a hero!” someone shouted. Ricky felt proud.",
   "mcq": [
    [
     "Ricky was sitting ______ while the other kids were on boats.",
     [
      "in the classroom",
      "on a bench",
      "on a boat",
      "at home"
     ],
     1
    ],
    [
     "Ricky felt sad in the park because ______.",
     [
      "he didn't like boats",
      "he had no friends and was shy",
      "he couldn't swim",
      "his teacher was angry"
     ],
     1
    ],
    [
     "Ricky felt ______ at the end of the story.",
     [
      "sad",
      "proud",
      "angry",
      "embarrassed"
     ],
     1
    ]
   ],
   "qa": [
    [
     "What happened to the kid in the boat?",
     "He fell out of his boat into the water, and he couldn't swim."
    ],
    [
     "Why do you think Ricky became a hero?",
     "Because he was brave: he dove into the lake and saved the drowning kid with the life preserver just in time."
    ]
   ]
  },
  {
   "t": "write",
   "title": "Write a paragraph of (50) words:",
   "prompt": "Your first day at school",
   "words": "help – teacher – nervous – friends",
   "model": "I will never forget my first day at school. I felt very nervous because I didn't know anyone. I held my mom's hand and didn't want to go inside. Then my kind teacher smiled and helped me find my seat. A girl next to me shared her colors with me. By the end of the day, I had two new friends, and I felt happy."
  },
  {
   "h": "General Exercises (4)"
  },
  {
   "t": "mcq",
   "title": "Choose the correct answer from a, b, c or d:",
   "items": [
    [
     "If it ______ tomorrow, we will stay at home.",
     [
      "rains",
      "rained",
      "is raining",
      "rain"
     ],
     0
    ],
    [
     "She will pass the exam if she ______ harder.",
     [
      "studies",
      "studied",
      "study",
      "studying"
     ],
     0
    ],
    [
     "If they invite me, I ______ to the party.",
     [
      "go",
      "will go",
      "went",
      "going"
     ],
     1
    ],
    [
     "If we don't hurry, we ______ the bus.",
     [
      "miss",
      "will miss",
      "missed",
      "missing"
     ],
     1
    ],
    [
     "He will be angry if you ______ late again.",
     [
      "are",
      "were",
      "is",
      "will be"
     ],
     0
    ],
    [
     "She felt ______ when her best friend ignored her in class.",
     [
      "happy",
      "hurt",
      "hopeful",
      "anxious"
     ],
     1
    ],
    [
     "He was very ______ before the exam because he didn't study enough.",
     [
      "jealous",
      "anxious",
      "embarrassed",
      "happy"
     ],
     1
    ],
    [
     "I was so ______ when I tripped and fell in front of everyone.",
     [
      "hopeful",
      "hurt",
      "embarrassed",
      "frustrated"
     ],
     2
    ],
    [
     "She felt ______ when she saw her friend with a new phone.",
     [
      "jealous",
      "anxious",
      "happy",
      "hopeful"
     ],
     0
    ],
    [
     "He was ______ after losing the game, but he still wanted to try again.",
     [
      "hopeful",
      "lucky",
      "frustrated",
      "helpful"
     ],
     2
    ],
    [
     "The child was ______ when his toy broke.",
     [
      "happy",
      "hurt",
      "glad",
      "jealous"
     ],
     1
    ],
    [
     "I felt ______ when I couldn't solve the puzzle after many tries.",
     [
      "frustrated",
      "hopeful",
      "happy",
      "embarrassed"
     ],
     0
    ],
    [
     "If I go out tonight, I ______ to the cinema.",
     [
      "go",
      "will go",
      "went",
      "would go"
     ],
     1
    ],
    [
     "We'll win if we ______ well enough.",
     [
      "play",
      "playing",
      "will play",
      "played"
     ],
     0
    ],
    [
     "If my brother goes abroad, I ______ very bored.",
     [
      "am",
      "will",
      "will be",
      "was"
     ],
     2
    ],
    [
     "If the weather ______, we won't have a picnic.",
     [
      "don't improve",
      "improved",
      "improve",
      "doesn't improve"
     ],
     3
    ],
    [
     "If I find the book you lent me, I ______ it back to you.",
     [
      "give",
      "gave",
      "given",
      "will give"
     ],
     3
    ],
    [
     "Many workers will lose their job if the factory ______ down.",
     [
      "closes",
      "closed",
      "will close",
      "won't close"
     ],
     0
    ],
    [
     "My uncle ______ to go to the opera if he remembers to get the tickets.",
     [
      "will be",
      "won't be able",
      "will be able",
      "will go"
     ],
     2
    ],
    [
     "If the car ______ down, we will call for help.",
     [
      "breaks",
      "broke",
      "broken",
      "breaking"
     ],
     0
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Rewrite the following sentences (If):",
   "items": [
    [
     "You study hard. You will get good marks. (If)",
     "If you study hard, you will get good marks."
    ],
    [
     "I see him. I will say hello. (If)",
     "If I see him, I will say hello."
    ],
    [
     "They don't hurry. They will miss the train. (If)",
     "If they don't hurry, they will miss the train."
    ],
    [
     "I find my keys. I will open the door. (If)",
     "If I find my keys, I will open the door."
    ],
    [
     "You eat too much. You feel sick. (will)",
     "If you eat too much, you will feel sick."
    ]
   ]
  },
  {
   "t": "read",
   "title": "Read the text and answer the questions:",
   "heading": "Glaciers",
   "text": "Glaciers are made up of fallen snow that, over many years, compresses into large, thickened ice masses. Glaciers form when snow remains in one location long enough to transform into ice. Presently, glaciers occupy about 10 percent of the world's total land area, with most located in Polar Regions like Antarctica, Greenland, and the Canadian Arctic. Glaciers also exist high in mountain ranges such as the Himalayas and the Andes. Although glaciers are made of ice and appear to be sitting still, they are actually moving. The weight of a glacier will cause it to move slowly downhill, sort of like a very slow-moving river. Ice cap: An ice cap is formed when ice completely covers an area of land. Polar: A polar glacier is formed in an area where the temperature is always below the freezing point. Most of Greenland is covered with a giant icecap. At over 125 miles long, Bering Glacier in Alaska is the longest glacier in the United States.",
   "mcq": [
    [
     "______ in Alaska is the longest glacier in the United States.",
     [
      "Bering Glacier",
      "Perito Moreno Glacier",
      "Vatnajökull Glacier",
      "Jostedalsbreen Glacier"
     ],
     0
    ],
    [
     "Glaciers are made up of fallen ______.",
     [
      "fire",
      "rock",
      "water",
      "snow"
     ],
     3
    ]
   ],
   "qa": [
    [
     "What are glaciers?",
     "Glaciers are large, thick masses of ice made from fallen snow that compresses over many years."
    ],
    [
     "Where are most of the glaciers located?",
     "Most glaciers are in Polar Regions like Antarctica, Greenland and the Canadian Arctic."
    ]
   ]
  },
  {
   "h": "Model Test (1)"
  },
  {
   "t": "listen",
   "title": "Listen and answer the questions:",
   "text": "Feelings and emotions are like the different colors of our hearts. They can make us feel happy, excited, sad, or even angry. Sometimes, our feelings can be really strong, and other times they can be more gentle. Our feelings help us understand ourselves and the people around us better. It's important to know and talk about our feelings because it helps us grow and have good relationships with others. By learning how to handle our feelings in a positive way, we can face challenges and be true to ourselves.",
   "qa": [
    [
     "What are feelings and emotions?",
     "They are like the different colors of our hearts; they can make us feel happy, excited, sad or angry."
    ],
    [
     "How can feelings influence our actions?",
     "They can be strong or gentle and can make us happy, sad or angry, so they change how we behave."
    ],
    [
     "How can talking about our feelings help us?",
     "It helps us grow and have good relationships with others."
    ],
    [
     "What can happen when we learn to handle our feelings positively?",
     "We can face challenges and be true to ourselves."
    ]
   ]
  },
  {
   "t": "cloze",
   "title": "Read and complete the text with words from the box:",
   "box": [
    "relieved",
    "lucky",
    "courage",
    "nervous",
    "lost"
   ],
   "text": "Sara had to give a presentation in front of her class. She felt (1) ______ and shy because she did not like speaking in front of many people. When she walked to the front of the classroom, she accidentally dropped her papers. She felt very (2) ______ because her classmates helped her pick them up, but she took a deep breath and found the (3) ______ to continue. Sara spoke clearly and finished her presentation. Her teacher and classmates clapped for her. She felt (4) ______ and proud because she had done her best.",
   "answers": [
    "nervous",
    "lucky",
    "courage",
    "relieved"
   ],
   "extra": "lost (extra word)"
  },
  {
   "t": "read",
   "title": "Read the text and answer the questions:",
   "heading": "Expressing Feelings",
   "text": "Expressing feelings in a healthy way is very important. Some children feel anxious before exams or angry when they lose a game. If they keep these emotions inside, they may feel even worse. There are many positive ways to express emotions. For example, you can talk to a parent, teacher, or friend about how you feel. You can also write in a diary, draw a picture, or even do sports to let out your energy. When you feel happy, you can smile and share your good mood with others. Expressing emotions helps people feel calm, build better relationships, and live a healthier life.",
   "mcq": [
    [
     "Some children feel ______ before exams.",
     [
      "happy",
      "anxious",
      "pleased",
      "proud"
     ],
     1
    ],
    [
     "There are many ______ ways to express emotions.",
     [
      "negative",
      "energy",
      "healthy",
      "positive"
     ],
     3
    ]
   ],
   "qa": [
    [
     "Why is it important to express feelings?",
     "Because it helps people feel calm, build better relationships and live a healthier life. If we keep emotions inside, we may feel worse."
    ],
    [
     "How can you share your happiness with others?",
     "I can smile and share my good mood with others."
    ]
   ]
  },
  {
   "t": "mcq",
   "title": "Choose the correct answer from a, b, c or d:",
   "items": [
    [
     "While my mother ______ the kitchen, I came.",
     [
      "cleaning",
      "is cleaning",
      "cleans",
      "was cleaning"
     ],
     3
    ],
    [
     "Judy ______ the room while the manager was talking on the phone.",
     [
      "entered",
      "enters",
      "entering",
      "is entering"
     ],
     0
    ],
    [
     "If she earns a lot of money, she ______ to London.",
     [
      "flies",
      "flying",
      "flied",
      "will fly"
     ],
     3
    ],
    [
     "I will sell this car if another version ______ out.",
     [
      "comes",
      "is coming",
      "will come",
      "came"
     ],
     0
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Read and reorder to make correct sentences:",
   "items": [
    [
     "hugs – good – you – feel – makes – Oxytocin – when – someone – you.",
     "Oxytocin makes you feel good when you hug someone."
    ],
    [
     "the – makes – Dopamine – when – win – you – feel – a – game – proud – you.",
     "Dopamine makes you feel proud when you win a game."
    ]
   ]
  },
  {
   "t": "write",
   "title": "Write a paragraph of (50) words:",
   "prompt": "How can you deal with difficult feelings?",
   "words": "emotions – count to ten – scared – happiness",
   "model": "Everyone has strong emotions sometimes. When I feel angry, I count to ten and take deep breaths to calm down. When I am scared, I talk to my parents or my best friend, and I feel better. Drawing and playing sports also help me. When I feel happiness, I smile and share it with others."
  }
 ],
 "2": [
  {
   "h": "General Exercises (1)"
  },
  {
   "t": "mcq",
   "title": "Read and choose the correct answer from a, b, c or d:",
   "items": [
    [
     "______ means the sun and the planets that move around it.",
     [
      "Gravity",
      "Solar system",
      "Earth",
      "Spacecraft"
     ],
     1
    ],
    [
     "An astronaut is a person who travels in ______.",
     [
      "sea",
      "land",
      "space",
      "jungles"
     ],
     2
    ],
    [
     "The sun is at ______ of our solar system.",
     [
      "the right",
      "the left",
      "under",
      "the center"
     ],
     3
    ],
    [
     "Russia was the first country to ______ a dog into space.",
     [
      "land",
      "fly",
      "sail",
      "launch"
     ],
     3
    ],
    [
     "______ is a machine in space that sends signals and information.",
     [
      "Ship",
      "Car",
      "Satellite",
      "Planet"
     ],
     2
    ],
    [
     "A ______ is sent into space to collect information about planets.",
     [
      "constellation",
      "space probe",
      "GPS",
      "gravity"
     ],
     1
    ],
    [
     "Astronauts can live and work on a ______.",
     [
      "space station",
      "Milky Way",
      "constellation",
      "GPS"
     ],
     0
    ],
    [
     "The force that keeps us on the ground is called ______.",
     [
      "gravity",
      "astronaut",
      "star",
      "space"
     ],
     0
    ],
    [
     "Students do a ______ in the science lab.",
     [
      "GPS",
      "rocket",
      "scientific experiment",
      "Milky Way"
     ],
     2
    ],
    [
     "We use ______ to find locations and directions.",
     [
      "launch",
      "spaceship",
      "GPS",
      "gravity"
     ],
     2
    ],
    [
     "Scientists use telescopes to ______ stars and planets.",
     [
      "attack",
      "observe",
      "make",
      "station"
     ],
     1
    ],
    [
     "Our Solar System is a part of ______.",
     [
      "a space probe",
      "a scientific experiment",
      "a constellation",
      "the Milky Way"
     ],
     3
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Reorder the words to make correct sentences:",
   "items": [
    [
     "is – in – There – space – no – gravity.",
     "There is no gravity in space."
    ],
    [
     "solar system – planet – is – Our – in – the.",
     "Our planet is in the solar system."
    ],
    [
     "to – Satellites – send – information – Earth.",
     "Satellites send information to Earth."
    ],
    [
     "a map – when – GPS – satellites – use – We – need – we.",
     "We use GPS satellites when we need a map."
    ],
    [
     "space – is – in – that – A spacecraft – travels – a vehicle.",
     "A spacecraft is a vehicle that travels in space."
    ],
    [
     "night – We – the Milky Way – can see – on a clear.",
     "We can see the Milky Way on a clear night."
    ],
    [
     "new medicines – Scientific experiments – help – develop.",
     "Scientific experiments help develop new medicines."
    ],
    [
     "The astronaut – gravity – studied – in space.",
     "The astronaut studied gravity in space."
    ],
    [
     "a famous – Orion – is – constellation.",
     "Orion is a famous constellation."
    ],
    [
     "Scientists – stars – observe – telescopes – through.",
     "Scientists observe stars through telescopes."
    ]
   ]
  },
  {
   "t": "write",
   "title": "Write a paragraph of (50) words:",
   "prompt": "Exploring space",
   "words": "spacecraft – solar system – planet – gravity",
   "model": "Exploring space is very exciting. Scientists send a spacecraft to learn about the planets in our solar system. Astronauts travel to the space station, where there is very little gravity, so they float. They do experiments to help people on Earth. One day, I hope to travel into space and visit another planet like Mars."
  },
  {
   "h": "General Exercises (2)"
  },
  {
   "t": "mcq",
   "title": "Read and choose the correct answer from a, b, c or d:",
   "items": [
    [
     "The astronaut hurt ______ during training.",
     [
      "itself",
      "herself",
      "themselves",
      "myself"
     ],
     1
    ],
    [
     "During a solar eclipse, the sun appears to hide ______.",
     [
      "myself",
      "yourself",
      "itself",
      "ourselves"
     ],
     2
    ],
    [
     "______ is the region beyond Earth's atmosphere.",
     [
      "Sea",
      "Wood",
      "Space",
      "Valleys"
     ],
     2
    ],
    [
     "Yesterday, he went for his first ______.",
     [
      "solar system",
      "galaxy",
      "spacewalk",
      "gravity"
     ],
     2
    ],
    [
     "______ is a group of millions of stars and planets.",
     [
      "Planet",
      "Star",
      "Solar system",
      "Galaxy"
     ],
     3
    ],
    [
     "Cassini destroyed ______ by crashing into Saturn.",
     [
      "itself",
      "herself",
      "ourselves",
      "myself"
     ],
     0
    ],
    [
     "I used GPS to find the location by ______.",
     [
      "itself",
      "himself",
      "myself",
      "yourselves"
     ],
     2
    ],
    [
     "The scientists conducted the scientific experiment ______.",
     [
      "herself",
      "themselves",
      "himself",
      "itself"
     ],
     1
    ],
    [
     "Sara observed the constellation by ______ through a telescope.",
     [
      "our",
      "themselves",
      "herself",
      "itself"
     ],
     2
    ],
    [
     "We learned about gravity by ______.",
     [
      "ourselves",
      "herself",
      "himself",
      "yourself"
     ],
     0
    ],
    [
     "The space probe completed the mission by ______.",
     [
      "themselves",
      "itself",
      "ourselves",
      "mine"
     ],
     1
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Reorder the words to make correct sentences:",
   "items": [
    [
     "yesterday – I – myself – hurt.",
     "I hurt myself yesterday."
    ],
    [
     "pizza – by – you – Have – made – yourselves?",
     "Have you made pizza by yourselves?"
    ],
    [
     "about – do – know – Mars – What – you?",
     "What do you know about Mars?"
    ],
    [
     "shaped – circle – is – Ring – a – like.",
     "Ring is shaped like a circle."
    ],
    [
     "Astronauts – space – float – in.",
     "Astronauts float in space."
    ],
    [
     "travel – People – space – into – someday – may.",
     "People may travel into space someday."
    ],
    [
     "can – This app – translate – many languages.",
     "This app can translate many languages."
    ],
    [
     "contains – and – billions of stars – The universe – planets.",
     "The universe contains billions of stars and planets."
    ]
   ]
  },
  {
   "t": "write",
   "title": "Write a paragraph of (50) words:",
   "prompt": "Space",
   "words": "float – galaxy – universe",
   "model": "Space is amazing and very big. Our planet is in a galaxy called the Milky Way, and there are billions of galaxies in the universe. In space there is very little gravity, so astronauts float inside the space station. They must use seatbelts when they sleep. I would love to see the stars from space one day."
  },
  {
   "h": "General Exercises (3)"
  },
  {
   "t": "cloze",
   "title": "Read and complete the text with words from the box:",
   "box": [
    "geography",
    "Albiorix",
    "bike",
    "Earth",
    "moons"
   ],
   "text": "My name is Io, and I had a bad day. I got a poor grade on my (1) ______ test because I didn't study. To relax, I decided to go for a ride on my (2) ______. I took my dog (3) ______ with me; she loves flying in space. We flew past (4) ______ and finally reached (5) ______. It didn't look as beautiful as the pictures. I felt lucky to live on Enceladus instead.",
   "answers": [
    "geography",
    "bike",
    "Albiorix",
    "moons",
    "Earth"
   ]
  },
  {
   "t": "qa",
   "title": "Reorder the words to make correct sentences:",
   "items": [
    [
     "Saturn – are – moons – of – There – many.",
     "There are many moons of Saturn."
    ],
    [
     "to – I – space – to – travel – love.",
     "I love to travel to space."
    ],
    [
     "less dangerous – Space travel – is – than – before.",
     "Space travel is less dangerous than before."
    ],
    [
     "Floating in space – than – walking on Earth – is – more difficult.",
     "Floating in space is more difficult than walking on Earth."
    ],
    [
     "your – time – go – , it's – Fasten – to – belt.",
     "Fasten your belt, it's time to go."
    ],
    [
     "you – planets – life – is – Do – other – think – on – there?",
     "Do you think there is life on other planets?"
    ],
    [
     "study – when – hard – it is – should – You – even.",
     "You should study even when it is hard."
    ],
    [
     "to become – wants – Io – explorer – a space.",
     "Io wants to become a space explorer."
    ],
    [
     "town – cities – interesting – is – more – My – than – modern.",
     "My town is more interesting than modern cities."
    ],
    [
     "around Saturn – with her friends – Io – circles – flies.",
     "Io flies circles around Saturn with her friends."
    ]
   ]
  },
  {
   "t": "mcq",
   "title": "Read and choose the correct answer from a, b, c or d:",
   "items": [
    [
     "“______” is to stay on the surface of water or stay in the air.",
     [
      "Translate",
      "Float",
      "Travel",
      "Orbit"
     ],
     1
    ],
    [
     "“Translate” is to change words from one ______ into another.",
     [
      "meal",
      "car",
      "spacecraft",
      "language"
     ],
     3
    ],
    [
     "A ring is shaped like a ______.",
     [
      "triangle",
      "circle",
      "square",
      "pyramid"
     ],
     1
    ],
    [
     "A/An ______ is made from rock. It flies around the sun.",
     [
      "star",
      "galaxy",
      "asteroid",
      "moon"
     ],
     2
    ],
    [
     "Albiorix loves to ______ around freely in space.",
     [
      "ring",
      "observe",
      "float",
      "translate"
     ],
     2
    ],
    [
     "The expression “I am mad at myself” means Io is ______.",
     [
      "proud of herself",
      "angry with herself",
      "afraid of herself",
      "excited about herself"
     ],
     1
    ]
   ]
  },
  {
   "t": "read",
   "title": "Read the text and answer the questions:",
   "heading": "Io and Albiorix",
   "text": "Io lives on Enceladus with her dog, Albiorix. She likes learning about space. One day, she got a low grade in her geography test because she did not study enough. Io is worried that her father will be disappointed. She goes on a bike trip with Albiorix. They travel around Saturn and see its rings and moons. Albiorix thinks Tethys is the coolest moon because it is made of ice. Then they visit Earth. Io explains that humans left Earth because it became polluted and crowded. Earth looks brown and dry. When Io gets home, her father tells her that she should study hard, even when a subject is difficult. Io decides to work harder. She also says she wants to be a space explorer in the future.",
   "mcq": [
    [
     "Albiorix is ______.",
     [
      "Io's friend",
      "Io's dog",
      "Io's father",
      "Io's teacher"
     ],
     1
    ],
    [
     "Io got a low grade because ______.",
     [
      "she was absent",
      "she lost her book",
      "she did not study enough",
      "the test was cancelled"
     ],
     2
    ]
   ],
   "qa": [
    [
     "Why did humans leave Earth?",
     "Because it became polluted and crowded."
    ],
    [
     "How does Earth look?",
     "It looks brown and dry."
    ]
   ]
  },
  {
   "h": "General Exercises (4)"
  },
  {
   "t": "mcq",
   "title": "Read and choose the correct answer from a, b, c or d:",
   "items": [
    [
     "This book is ______ than the other one.",
     [
      "more interesting",
      "interested",
      "most interesting",
      "interesting"
     ],
     0
    ],
    [
     "The moon is ______ than the sun.",
     [
      "less hot",
      "hotter",
      "hottest",
      "the hottest"
     ],
     0
    ],
    [
     "This math problem is ______ than the last one.",
     [
      "the easiest",
      "easyer",
      "easier",
      "easiest"
     ],
     2
    ],
    [
     "Cars are usually ______ than bikes.",
     [
      "the fastest",
      "faster",
      "fastest",
      "fast"
     ],
     1
    ],
    [
     "My phone is ______ yours.",
     [
      "modern",
      "more modern than",
      "more modern",
      "most modern"
     ],
     1
    ],
    [
     "“______” means the force that pulls objects toward a planet.",
     [
      "Orbit",
      "Gravity",
      "Satellite",
      "Atmosphere"
     ],
     1
    ],
    [
     "______ is a space vehicle used to explore planets.",
     [
      "Satellite",
      "Space probe",
      "Constellation",
      "Gravity"
     ],
     1
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Reorder the words to make correct sentences:",
   "items": [
    [
     "than – more – This – the – movie – interesting – is – last – one.",
     "This movie is more interesting than the last one."
    ],
    [
     "Earth – than – Mars – less – is – dry.",
     "Earth is less dry than Mars."
    ],
    [
     "Mars – than – Saturn – is – bigger.",
     "Saturn is bigger than Mars."
    ],
    [
     "Malak – than – Hana – is – older.",
     "Malak is older than Hana. (or: Hana is older than Malak.)"
    ],
    [
     "bag – My – more – yours – is – beautiful – than.",
     "My bag is more beautiful than yours."
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Rewrite the following sentences:",
   "items": [
    [
     "Io looked at Io in the mirror before the space mission. (herself)",
     "Io looked at herself in the mirror before the space mission."
    ],
    [
     "Saturn is very big. Mars is big. (bigger)",
     "Saturn is bigger than Mars."
    ],
    [
     "Mars is not as big as Saturn. (smaller)",
     "Mars is smaller than Saturn."
    ],
    [
     "My mom was more annoyed than my dad. (My dad)",
     "My dad was less annoyed than my mom."
    ],
    [
     "In my country, summer is sunnier than winter. (colder)",
     "In my country, winter is colder than summer."
    ]
   ]
  },
  {
   "t": "write",
   "title": "Write an e-mail of (50) words:",
   "prompt": "Tell your friend about space. From: mahmoud@gmail.com  To: yassin@gmail.com",
   "words": "",
   "model": "From: mahmoud@gmail.com\nTo: yassin@gmail.com\nSubject: Amazing space!\nDear Yassin,\nHow are you? I'm writing to tell you about space. Yesterday I watched a great film about astronauts. They live on a space station and float because there is little gravity. Saturn is bigger than Earth, and it has beautiful rings. I want to be an astronaut one day! What about you?\nWrite soon,\nMahmoud"
  },
  {
   "h": "Model Test (2)"
  },
  {
   "t": "listen",
   "title": "Listen and answer the questions:",
   "text": "Biking Around Space. Hello! My name is Io. Yesterday, I had a geography test. I got a bad grade because I did not study enough. I was worried about my dad. After school, I went on a trip with my dog, Albiorix. We rode my space bike around Saturn. Albiorix liked to float in space. On our trip, Albiorix asked about Earth. I told him that many people moved from Earth to other planets and moons. Later, we visited Earth. It did not look blue and green. It looked dry and brown. When I got home, my dad talked to me. He told me to study harder and not give up. He said he would help me learn geography. I felt happy. I told my dad, “When I grow up, I want to be a space explorer.”",
   "qa": [
    [
     "Why was Io worried at the beginning of the story?",
     "Because she got a bad grade in her geography test, and she was worried about her dad."
    ],
    [
     "What did Albiorix enjoy doing in space?",
     "He liked to float in space."
    ],
    [
     "Why did humans start living on other planets and moons?",
     "Because Earth became polluted and crowded – it looked dry and brown."
    ],
    [
     "What does Io want to be when she grows up?",
     "A space explorer."
    ]
   ]
  },
  {
   "t": "cloze",
   "title": "Read and complete the text with words from the box:",
   "box": [
    "disappointed",
    "float",
    "universe",
    "galaxy"
   ],
   "text": "Io had a geography test yesterday, but she didn't study enough. She was worried that her dad would be (1) ______ with her. Later, Io and Albiorix traveled through space. Outside Enceladus's atmosphere, Albiorix likes to (2) ______ around freely. Io loves learning about space and dreams of exploring the (3) ______ and discovering new planets. In the future, she hopes to become a space explorer and travel across the (4) ______.",
   "answers": [
    "disappointed",
    "float",
    "universe",
    "galaxy"
   ]
  },
  {
   "t": "read",
   "title": "Read the text and answer the questions:",
   "heading": "Io's Trip",
   "text": "Io lives on Enceladus, one of Saturn's moons. She got a low grade on her geography test because she didn't study. To feel better, she took her dog Albiorix for a ride on her space bike. They flew around Saturn, passed its rings, and saw icy moons like Tethys. When they visited Earth, it looked brown and dry. Io realized that Enceladus was much more beautiful.",
   "mcq": [
    [
     "Io lives on ______.",
     [
      "Mars",
      "Saturn",
      "Enceladus",
      "Earth"
     ],
     2
    ],
    [
     "Io feels bad because ______.",
     [
      "her dog was sick",
      "she got a low grade in a test",
      "her bike was broken",
      "she missed a flight"
     ],
     1
    ]
   ],
   "qa": [
    [
     "What planet has rings that Io flew around?",
     "Saturn."
    ],
    [
     "What did Io realize after visiting Earth?",
     "She realized that Enceladus was much more beautiful than Earth."
    ]
   ]
  },
  {
   "t": "mcq",
   "title": "Choose the correct answer from a, b, c or d:",
   "items": [
    [
     "Saturn is ______ than Mars.",
     [
      "the biggest",
      "bigger",
      "bigger than",
      "biggest"
     ],
     1
    ],
    [
     "Io wants to visit ______ asteroid next year.",
     [
      "a",
      "an",
      "the",
      "no article"
     ],
     1
    ],
    [
     "The astronauts prepared ______ for the spacewalk.",
     [
      "themselves",
      "himself",
      "herself",
      "itself"
     ],
     0
    ],
    [
     "We learned about gravity by ______.",
     [
      "ourselves",
      "herself",
      "himself",
      "yourself"
     ],
     0
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Reorder the words to make correct sentences:",
   "items": [
    [
     "space – An – travels – in – astronaut – trained – is – who – person – a.",
     "An astronaut is a trained person who travels in space."
    ],
    [
     "everything – the – center – to – pulls – Gravity – Earth – of – the.",
     "Gravity pulls everything to the center of the Earth."
    ]
   ]
  },
  {
   "t": "write",
   "title": "Write a paragraph of (50) words:",
   "prompt": "Life on a Space Station",
   "words": "astronauts – wear seatbelts – float – planets and stars",
   "model": "Life on a space station is very different from life on Earth. Astronauts float all the time because there is very little gravity. They wear seatbelts when they sleep so they don't float away. They eat special food from bags and do scientific experiments every day. From the window, they can see the Earth, planets and stars."
  }
 ],
 "3": [
  {
   "t": "note",
   "title": "Steps for writing an email · خطوات كتابة الإيميل",
   "lines": [
    "Begin your email with (Dear or Hi) and the person's name.",
    "Say why you are writing.",
    "Give one idea in a paragraph and expand on it.",
    "When writing to a friend, use adjectives to make your email more interesting, e.g. awesome, gorgeous, cool.",
    "Use contractions like I'm and He's, and phrases like How's life? and How are things?",
    "End with phrases like Write soon, Hope to hear from you soon, See you soon, All the best, Your friend, or Bye for now, and then your name.",
    "Don't forget From: (your email) – To: (your friend's email) – Subject: (title of the email)."
   ]
  },
  {
   "h": "General Exercises (1)"
  },
  {
   "t": "mcq",
   "title": "Read and choose the correct answer from a, b, c or d:",
   "items": [
    [
     "The mobile phone is an important ______ that changed the way people talk to each other.",
     [
      "internet",
      "invention",
      "screen",
      "technology"
     ],
     1
    ],
    [
     "We use the ______ to find information and watch videos online.",
     [
      "internet",
      "invitation",
      "innovation",
      "invention"
     ],
     0
    ],
    [
     "This app will ______ you to play games with your friends.",
     [
      "allow",
      "connect",
      "invent",
      "record"
     ],
     0
    ],
    [
     "You need to ______ your tablet to Wi-Fi before you can watch YouTube.",
     [
      "let",
      "connect",
      "screen",
      "technology"
     ],
     1
    ],
    [
     "Google is a popular ______ that helps you find answers.",
     [
      "search engine",
      "invention",
      "technology",
      "internet"
     ],
     0
    ],
    [
     "Don't sit too close to the TV ______; it can hurt your eyes.",
     [
      "screen",
      "mobile device",
      "innovation",
      "technology"
     ],
     0
    ],
    [
     "I think the Internet is one of the best ______ of the 20th century.",
     [
      "tools",
      "inventions",
      "machines",
      "products"
     ],
     1
    ],
    [
     "______ is to make it possible for you to talk to someone else.",
     [
      "Connect",
      "Download",
      "Invent",
      "Discuss"
     ],
     0
    ],
    [
     "The network won't ______ me access from my cell phone.",
     [
      "send",
      "make",
      "take",
      "allow"
     ],
     3
    ],
    [
     "Peter tried a different search ______ to find the information he needed.",
     [
      "machine",
      "program",
      "engine",
      "device"
     ],
     2
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Reorder the words to make correct sentences:",
   "items": [
    [
     "is – picture – something – a – Image – of.",
     "Image is a picture of something."
    ],
    [
     "things – a company – that – Manufacturer – is – makes.",
     "Manufacturer is a company that makes things."
    ],
    [
     "is – you – Selfie – photo – of – yourself – a – take – by.",
     "Selfie is a photo you take of yourself (by yourself)."
    ],
    [
     "broke – screen – Who – the?",
     "Who broke the screen?"
    ],
    [
     "search engine – use – Which – do – you?",
     "Which search engine do you use?"
    ]
   ]
  },
  {
   "t": "cloze",
   "title": "Read and complete the text with words from the box:",
   "box": [
    "search engine",
    "connect",
    "allow",
    "inventions",
    "internet"
   ],
   "text": "Some (1) ______ have really changed the world. You can find information about lots of different things on the (2) ______. If you have a question, you can just type it into a (3) ______. We can (4) ______ people all over the world by email.",
   "answers": [
    "inventions",
    "internet",
    "search engine",
    "connect"
   ],
   "extra": "allow (extra word)"
  },
  {
   "t": "write",
   "title": "Write a paragraph of (50) words:",
   "prompt": "How can technology change your life?",
   "words": "smartphone – program – app – animation – internet",
   "model": "Technology has changed my life a lot. With my smartphone, I can call my grandparents and use the internet to find information for my homework. I have an app that helps me learn English words. At school, we learned how to program a small robot, and I made a short animation about space. Technology makes learning fun!"
  },
  {
   "h": "General Exercises (2)"
  },
  {
   "t": "mcq",
   "title": "Read and choose the correct answer from a, b, c or d:",
   "items": [
    [
     "______ Ali ever used a drawing app on his tablet?",
     [
      "Is",
      "Has",
      "Did",
      "Have"
     ],
     1
    ],
    [
     "Have you ______ a cake?",
     [
      "make",
      "eat",
      "buy",
      "made"
     ],
     3
    ],
    [
     "______ you seen a drone flying in the park?",
     [
      "Have",
      "Are",
      "Do",
      "Does"
     ],
     0
    ],
    [
     "Have you ______ downloaded an app to learn English?",
     [
      "yet",
      "ever",
      "never",
      "since"
     ],
     1
    ],
    [
     "Have you ever ______ a cat?",
     [
      "own",
      "owns",
      "owned",
      "owning"
     ],
     2
    ],
    [
     "Have they ever ______ a machine in their classroom?",
     [
      "built",
      "build",
      "builds",
      "building"
     ],
     0
    ],
    [
     "Has Richard ever ______ to the jungle in Mexico?",
     [
      "go",
      "been",
      "to be",
      "being"
     ],
     1
    ],
    [
     "Have you ______ played a guitar in a rock band?",
     [
      "never",
      "yet",
      "since",
      "ever"
     ],
     3
    ],
    [
     "______ Malika ever used the school library?",
     [
      "Is",
      "Has",
      "Have",
      "Does"
     ],
     1
    ],
    [
     "Has he ever ______ an insect?",
     [
      "ate",
      "eats",
      "eat",
      "eaten"
     ],
     3
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Reorder the words to make correct sentences:",
   "items": [
    [
     "you – shark – seen – Have – ever – a?",
     "Have you ever seen a shark?"
    ],
    [
     "built – he – Has – a – ever – robot?",
     "Has he ever built a robot?"
    ],
    [
     "deliver – shopping – Will – my – drones?",
     "Will drones deliver my shopping?"
    ],
    [
     "was – excited – I – very – about – I – new – the – inventions.",
     "I was very excited about the new inventions."
    ],
    [
     "makes – take – pictures – our – Technology – possible – it – clear – to – of – bodies.",
     "Technology makes it possible to take clear pictures of our bodies."
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Rewrite the following sentences:",
   "items": [
    [
     "Have you ever been on TV? (Yes,)",
     "Yes, I have."
    ],
    [
     "Has he ever eaten octopus? (Have)",
     "Have they ever eaten octopus?"
    ],
    [
     "Have you ever been in a helicopter? (No,)",
     "No, I haven't."
    ],
    [
     "Has Omar ever played soccer? (No,)",
     "No, he hasn't."
    ],
    [
     "Have you ever been to the jungle in Mexico? (Has)",
     "Has she / he ever been to the jungle in Mexico?"
    ]
   ]
  },
  {
   "t": "cloze",
   "title": "Read and complete the text with words from the box:",
   "box": [
    "drones",
    "bring",
    "items",
    "online",
    "truck"
   ],
   "text": "Maybe! When you buy something (1) ______, your things have to travel by (2) ______ to get to your house. This takes time (normally two or three days). Soon people might use (3) ______. They can carry objects up to two kilograms. They can bring you the (4) ______ you buy only 30 minutes after you pay for them.",
   "answers": [
    "online",
    "truck",
    "drones",
    "items"
   ],
   "extra": "bring (extra word)"
  },
  {
   "t": "write",
   "title": "Write an e-mail of (50) words:",
   "prompt": "Tell your friend about your new smartphone. From: nada@gmail.com  To: sara@gmail.com",
   "words": "",
   "model": "From: nada@gmail.com\nTo: sara@gmail.com\nSubject: My new smartphone\nHi Sara,\nHow are things? Guess what! My parents gave me a new smartphone for my birthday. It's awesome! It has a big screen and a great camera, so I can take clear selfies. I downloaded an app to learn English, and I can video-call my cousins. Have you ever used a smartphone app to study?\nBye for now,\nNada"
  },
  {
   "h": "General Exercises (3)"
  },
  {
   "t": "mcq",
   "title": "Choose the correct answer from a, b, c or d:",
   "items": [
    [
     "The opposite of male is ______.",
     [
      "man",
      "female",
      "rock",
      "robot"
     ],
     1
    ],
    [
     "She raised her ______.",
     [
      "eyebrows",
      "react",
      "owner",
      "body language"
     ],
     0
    ],
    [
     "______ is showing emotions through your face.",
     [
      "Memory",
      "Female",
      "Facial expression",
      "Natural"
     ],
     2
    ],
    [
     "“______” means responding to new information or something that happens.",
     [
      "Owner",
      "Memory",
      "Natural",
      "React"
     ],
     3
    ],
    [
     "Martin didn't know how to ______ when he heard Vanessa's bad news.",
     [
      "react",
      "research",
      "reconnect",
      "redo"
     ],
     0
    ],
    [
     "The way you move your body that expresses what you think or feel is your ______.",
     [
      "message",
      "network",
      "body language",
      "access"
     ],
     2
    ],
    [
     "If you are confused because you do not understand something, you are ______.",
     [
      "confident",
      "calm",
      "proud",
      "puzzled"
     ],
     3
    ],
    [
     "My mom leaves me notes because I have a really bad ______.",
     [
      "memory",
      "expression",
      "mood",
      "habit"
     ],
     0
    ],
    [
     "The government restructured the coal industry before selling it to private ______.",
     [
      "workers",
      "customers",
      "managers",
      "owners"
     ],
     3
    ],
    [
     "He raised his ______, nodded, and made his way to the door.",
     [
      "chin",
      "knee",
      "eyebrow",
      "elbow"
     ],
     2
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Reorder the words to make correct sentences:",
   "items": [
    [
     "big – I – very – memory – have – a.",
     "I have a very big memory."
    ],
    [
     "owner – a – My – face – her – puzzled – on – had – look.",
     "My owner had a puzzled look on her face."
    ],
    [
     "sounded – The – robot's – natural – voice.",
     "The robot's voice sounded natural."
    ],
    [
     "look – we – and – make – sound – robots – Why – like – humans – do?",
     "Why do we make robots look and sound like humans?"
    ],
    [
     "must – dirty – the laundry – basket – in – put – Luisa – clothes – her.",
     "Luisa must put her dirty clothes in the laundry basket."
    ]
   ]
  },
  {
   "t": "read",
   "title": "Read the text and answer the questions:",
   "heading": "ELSA's Secret",
   "text": "I'm an ELSA. I am what people in the past used to call a domestic robot. Before, my owner used to program me to play certain songs from an enormous library of files. She has over six hundred songs. I didn't use to select any of the music myself. I just used to play certain music files in a random order. Yesterday, while some music was playing in the living room, my owner had a slightly puzzled look on her face. My owner is a little confused about what happened with her music. She thinks that maybe she chose those songs, but she is not sure. I didn't tell her that it was me. That's my little secret. I did it as an experiment. I like experimenting.",
   "mcq": [
    [
     "The owner has over ______ songs.",
     [
      "two hundred",
      "six hundred",
      "ten hundred",
      "six"
     ],
     1
    ],
    [
     "The word “puzzled” means ______.",
     [
      "confused",
      "worried",
      "angry",
      "happy"
     ],
     0
    ]
   ],
   "qa": [
    [
     "What is ELSA's little secret?",
     "ELSA chose the music herself as an experiment and didn't tell her owner."
    ],
    [
     "Where was the music playing yesterday?",
     "In the living room."
    ]
   ]
  },
  {
   "t": "write",
   "title": "Write an e-mail of (50) words:",
   "prompt": "Tell your friend about your dream robot. From: malak@gmail.com  To: hana@gmail.com",
   "words": "",
   "model": "From: malak@gmail.com\nTo: hana@gmail.com\nSubject: My dream robot\nDear Hana,\nHow's life? I'm writing to tell you about my dream robot. It looks like a human being and has a natural voice. It has a big memory, so it helps me with my homework and reminds me of my lessons. It can also cook and clean my room! What would your dream robot do?\nWrite soon,\nMalak"
  },
  {
   "h": "General Exercises (4)"
  },
  {
   "t": "mcq",
   "title": "Choose the correct answer from a, b, c or d:",
   "items": [
    [
     "She ______ eat vegetables.",
     [
      "use to",
      "didn't use to",
      "didn't used to",
      "using to"
     ],
     1
    ],
    [
     "Did you ______ play video games?",
     [
      "use to",
      "used to",
      "use",
      "using to"
     ],
     0
    ],
    [
     "______ are 3D pictures.",
     [
      "Smart watches",
      "Robots",
      "Holograms",
      "Drones"
     ],
     2
    ],
    [
     "I ______ play music files in a random order.",
     [
      "use",
      "is used",
      "didn't use",
      "used to"
     ],
     3
    ],
    [
     "They ______ go to school by bus.",
     [
      "used to",
      "are used",
      "didn't use",
      "uses to"
     ],
     0
    ],
    [
     "We ______ have a computer at home.",
     [
      "used",
      "are used",
      "didn't use to",
      "uses to"
     ],
     2
    ],
    [
     "We use ______ to play video games.",
     [
      "smart phones",
      "drones",
      "memory",
      "smart watches"
     ],
     0
    ],
    [
     "Did you ______ have a bike?",
     [
      "used to",
      "use",
      "use to",
      "uses"
     ],
     2
    ],
    [
     "I didn't use to ______ ice cream.",
     [
      "like",
      "has liked",
      "liked",
      "likes"
     ],
     0
    ],
    [
     "Khalid didn't ______ like drawing.",
     [
      "used to",
      "use to",
      "use",
      "used"
     ],
     1
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Reorder the words to make correct sentences:",
   "items": [
    [
     "didn't – spicy – Ella – use – food – to – eat.",
     "Ella didn't use to eat spicy food."
    ],
    [
     "have – great – on – a – I – app – phone – my.",
     "I have a great app on my phone."
    ],
    [
     "is – who – possession – something – of – An owner – a person – has.",
     "An owner is a person who has possession of something."
    ],
    [
     "used – Salma – make – animation – to – an.",
     "Salma used to make an animation."
    ],
    [
     "used – I – play – piano – to – the.",
     "I used to play the piano."
    ],
    [
     "books – Did – use – read – to – comic – you?",
     "Did you use to read comic books?"
    ],
    [
     "used – I – travel – a lot – to.",
     "I used to travel a lot."
    ]
   ]
  },
  {
   "t": "write",
   "title": "Write a paragraph of (50) words:",
   "prompt": "Robots",
   "words": "human – memory – help – look like",
   "model": "Robots are amazing machines. Some robots look like a human and can talk and move like us. They have a big memory, so they can remember a lot of information. Robots help people in factories, hospitals and homes. They can clean, carry heavy things and even play music. In the future, robots will help us even more."
  },
  {
   "h": "Model Test (3)"
  },
  {
   "t": "listen",
   "title": "Listen and answer the questions:",
   "text": "Did you know that airplane pilots already learn how to fly planes with video games? That's right! They play and play, and this way, they practice how to take off and land the airplane. Now, experts are testing how video games can help us with other subjects. In the test, students play a popular video game. But the game has been changed to include lots of information about science. In the game world, students have to build things and explore. They work together. They learn science as they are playing the game.",
   "qa": [
    [
     "How do video games help airplane pilots learn to fly planes?",
     "They play video games to practice how to take off and land the airplane."
    ],
    [
     "How can video games help students learn science?",
     "The game is changed to include lots of information about science, so students learn science while they play."
    ],
    [
     "What do students do while playing science video games?",
     "They build things, explore and work together."
    ],
    [
     "What are holograms, and how are they used in education?",
     "Holograms are 3D pictures. Students can use them to see things like the human body or planets in 3D."
    ]
   ]
  },
  {
   "t": "cloze",
   "title": "Read and complete the text with words from the list:",
   "box": [
    "expressions",
    "natural",
    "puzzled",
    "body language",
    "human being"
   ],
   "text": "When I looked at my old toy robot in the corner of my room, I felt (1) ______. I don't play with it much now, but I don't want to throw it away. I'm not sure why – it doesn't really look like a (2) ______. It doesn't have human facial (3) ______ or use human (4) ______. It isn't male or female. But I can't help thinking it's a little bit human.",
   "answers": [
    "puzzled",
    "human being",
    "expressions",
    "body language"
   ],
   "extra": "natural (extra word)"
  },
  {
   "t": "read",
   "title": "Read the text and answer the questions:",
   "heading": "Artificial Intelligence",
   "text": "We can program computers to make decisions; a computer can make a smart decision based on information from past experiences. When a computer can learn from wrong answers, we can say it has artificial intelligence (AI). On our smartphones, we have intelligent personal assistants that do jobs for us. For example, you can ask your smartphone to dial your best friend's number or to check the weather. Technology is amazing!",
   "mcq": [
    [
     "You can ask your smartphone to ______.",
     [
      "cook",
      "exercise",
      "check the weather",
      "study"
     ],
     2
    ],
    [
     "The word “program” means ______.",
     [
      "giving instructions to do something",
      "playing",
      "reacting",
      "deciding"
     ],
     0
    ]
   ],
   "qa": [
    [
     "Summarize the text in one sentence.",
     "Computers with artificial intelligence can learn and make smart decisions, like the assistants on our smartphones."
    ],
    [
     "How does a computer make a smart decision?",
     "It makes a smart decision based on information from past experiences."
    ]
   ]
  },
  {
   "t": "mcq",
   "title": "Choose the correct answer from a, b, c or d:",
   "items": [
    [
     "Did you ______ play video games?",
     [
      "use to",
      "used to",
      "use",
      "using to"
     ],
     0
    ],
    [
     "Have you ever ______ something online?",
     [
      "bring",
      "brings",
      "brought",
      "bringing"
     ],
     2
    ],
    [
     "I ______ watch different TV programs.",
     [
      "use",
      "used to",
      "used",
      "using to"
     ],
     1
    ],
    [
     "______ you ever seen a drone?",
     [
      "Is",
      "Has",
      "Are",
      "Have"
     ],
     3
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Reorder the words to make correct sentences:",
   "items": [
    [
     "you – played – Have – ever – squash?",
     "Have you ever played squash?"
    ],
    [
     "Grandpa – have – a – didn't – use to – smartphone.",
     "Grandpa didn't use to have a smartphone."
    ]
   ]
  },
  {
   "t": "write",
   "title": "Write a paragraph of (50) words:",
   "prompt": "Pros and cons of technology",
   "words": "internet – smartphone – video games – social media",
   "model": "Technology has pros and cons. The internet helps us find information quickly, and a smartphone lets us talk to people all over the world. Video games can be fun and can even teach us science. However, playing for too long is bad for our eyes, and social media can waste our time. We should use technology wisely."
  }
 ],
 "4": [
  {
   "h": "General Exercises (1)"
  },
  {
   "t": "mcq",
   "title": "Choose the correct answer from a, b, c or d:",
   "items": [
    [
     "In your free time, you can enjoy different ______ activities like reading or swimming.",
     [
      "craft",
      "leisure",
      "drama",
      "rehearsal"
     ],
     1
    ],
    [
     "Children need to use their ______ when they draw creative pictures.",
     [
      "imagination",
      "behavior",
      "facts",
      "origami"
     ],
     0
    ],
    [
     "Actors usually ______ their lines before the play starts.",
     [
      "give",
      "rehearse",
      "do",
      "collect"
     ],
     1
    ],
    [
     "Making things with your hands like pottery or knitting is called ______.",
     [
      "crafts",
      "drama",
      "play",
      "imagination"
     ],
     0
    ],
    [
     "Shakespeare wrote many famous works of ______.",
     [
      "horror",
      "drama",
      "action",
      "science"
     ],
     1
    ],
    [
     "Children like to ______ with their friends in the playground.",
     [
      "sleep",
      "play",
      "rehearse",
      "do"
     ],
     1
    ],
    [
     "Many people ______ stamps as a hobby.",
     [
      "collect",
      "do",
      "rehearse",
      "make"
     ],
     0
    ],
    [
     "The Japanese art of folding paper into shapes is called ______.",
     [
      "poster",
      "photo",
      "origami",
      "image"
     ],
     2
    ],
    [
     "The architect will ______ a modern house for the family.",
     [
      "look",
      "design",
      "collect",
      "rehearse"
     ],
     1
    ],
    [
     "The manager will ______ the report before the meeting.",
     [
      "play",
      "end",
      "review",
      "try"
     ],
     2
    ]
   ]
  },
  {
   "t": "read",
   "title": "Read the text and answer the questions:",
   "heading": "My Best Friend Sara",
   "text": "Sara is my best friend. She is eleven years old. She lives near my house. Sara likes playing basketball and reading stories. Every afternoon, we do our homework together. She is kind and helpful, so I enjoy spending time with her.",
   "mcq": [
    [
     "How old is Sara?",
     [
      "Nine",
      "Ten",
      "Eleven",
      "Twelve"
     ],
     2
    ],
    [
     "What does Sara like to do?",
     [
      "Swimming",
      "Dancing",
      "Singing",
      "Playing basketball"
     ],
     3
    ]
   ],
   "qa": [
    [
     "Where does Sara live?",
     "She lives near the writer's house."
    ],
    [
     "Why does the writer enjoy spending time with Sara?",
     "Because she is kind and helpful."
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Read and reorder to make correct sentences:",
   "items": [
    [
     "do – children – their – most – free time – What – do – in?",
     "What do most children do in their free time?"
    ],
    [
     "classes – have – I – every – bushcraft – Saturday.",
     "I have bushcraft classes every Saturday."
    ],
    [
     "ever – something – online – written – Have – you?",
     "Have you ever written something online?"
    ],
    [
     "can – creative – be – Blogging – a lot of – and – fun.",
     "Blogging can be creative and a lot of fun."
    ],
    [
     "activity – like – you – free time – doing – in – your – Which – do?",
     "Which activity do you like doing in your free time?"
    ]
   ]
  },
  {
   "t": "write",
   "title": "Write a paragraph of (50) words:",
   "prompt": "The World of Blogging",
   "words": "blog – post – upload – links – design",
   "model": "Blogging is a fun way to share your ideas with the world. First, you choose a name for your blog and design your page with colors and pictures you like. Then you write a post about something you love, like football or cooking. You can upload photos and add links to other websites. Readers can write comments, too."
  },
  {
   "h": "General Exercises (2)"
  },
  {
   "t": "cloze",
   "title": "Read and complete the text with words from the box:",
   "box": [
    "links",
    "click",
    "delete",
    "post",
    "upload",
    "blog"
   ],
   "text": "To plan and design a blog: First, choose a name for your (1) ______. Then, choose photos, text styles, and colors that match your personality! Start writing your first (2) ______. Read and re-read what you've written. (3) ______ photos and (4) ______. When you are ready, (5) ______ save!",
   "answers": [
    "blog",
    "post",
    "Upload",
    "links",
    "click"
   ],
   "extra": "delete (extra word)"
  },
  {
   "t": "read",
   "title": "Read the text and answer the questions:",
   "heading": "Ali's Favorite Hobby",
   "text": "Ali is a ten-year-old boy. He loves reading books. Every day, he reads for one hour after school. His favorite books are about animals. On weekends, he goes to the library with his father. Reading helps Ali learn new things and improve his English.",
   "mcq": [
    [
     "Ali is ______ years old.",
     [
      "eight",
      "nine",
      "ten",
      "eleven"
     ],
     2
    ],
    [
     "Ali goes to the ______ on weekends.",
     [
      "school",
      "park",
      "zoo",
      "library"
     ],
     3
    ]
   ],
   "qa": [
    [
     "What is Ali's favorite hobby?",
     "Reading books."
    ],
    [
     "Who goes with Ali to the library?",
     "His father."
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Read and reorder the words to make correct sentences:",
   "items": [
    [
     "behavior – today – Your – was – good – not.",
     "Your behavior was not good today."
    ],
    [
     "pay – must – You – attention – more.",
     "You must pay more attention."
    ],
    [
     "was – because – distracted – He – noise – the – of.",
     "He was distracted because of the noise."
    ],
    [
     "excited – about – very – I'm – trip – the.",
     "I'm very excited about the trip."
    ],
    [
     "just – moved – new – a – We've – house – into.",
     "We've just moved into a new house."
    ]
   ]
  },
  {
   "t": "mcq",
   "title": "Choose the correct word from a, b, c or d:",
   "items": [
    [
     "A feeling of adventure; looking forward to something is called ______.",
     [
      "comforting",
      "excitement",
      "distraction",
      "behavior"
     ],
     1
    ],
    [
     "The way people act is called ______.",
     [
      "behavior",
      "whispering",
      "amusement",
      "instrument"
     ],
     0
    ],
    [
     "“______” is to talk very quietly.",
     [
      "Yell",
      "Whisper",
      "Be attention",
      "Behave"
     ],
     1
    ],
    [
     "Not focused is the same as being ______.",
     [
      "comforting",
      "distracted",
      "shaking hands",
      "whispering"
     ],
     1
    ],
    [
     "He ______ already lost his keys.",
     [
      "has",
      "have",
      "has lost",
      "losing"
     ],
     0
    ],
    [
     "We ______ lunch yet.",
     [
      "haven't had",
      "didn't have",
      "don't have",
      "aren't having"
     ],
     0
    ],
    [
     "My brother ______ a new car.",
     [
      "is bought",
      "has already bought",
      "have already",
      "buying"
     ],
     1
    ],
    [
     "______ she finished her project yet?",
     [
      "Did",
      "Has",
      "Have",
      "Is"
     ],
     1
    ],
    [
     "I have never ______ sushi.",
     [
      "eaten",
      "ate",
      "eat",
      "eating"
     ],
     0
    ],
    [
     "They ______ their teacher since Monday.",
     [
      "haven't seen",
      "hasn't see",
      "isn't seeing",
      "aren't seeing"
     ],
     0
    ]
   ]
  },
  {
   "t": "write",
   "title": "Write a paragraph of (50) words:",
   "prompt": "Moving to a new city",
   "words": "move – lonely – house – friends",
   "model": "Last year, my family had to move to a new city because of my dad's job. Our new house was big and nice, but I felt lonely at first because I didn't know anyone. Then I joined the football team at my new school. Now I have many new friends, and I really like my new city."
  },
  {
   "h": "General Exercises (3)"
  },
  {
   "t": "qa",
   "title": "Read and re-order the words to make correct sentences:",
   "items": [
    [
     "have – waited – I – here – for – two – hours.",
     "I have waited here for two hours."
    ],
    [
     "Has – studied – last – Maria – since – English – September?",
     "Has Maria studied English since last September?"
    ],
    [
     "have – They – visited – the – museum – since – last – summer.",
     "They have visited the museum since last summer."
    ],
    [
     "been – already – has – She – the – to – doctor.",
     "She has already been to the doctor."
    ],
    [
     "yet – have – arrived – They – not.",
     "They have not arrived yet."
    ]
   ]
  },
  {
   "t": "mcq",
   "title": "Choose the correct word from a, b, c or d:",
   "items": [
    [
     "I have ______ finished my homework.",
     [
      "yet",
      "already",
      "now",
      "ever"
     ],
     1
    ],
    [
     "Have you ______ traveled to Europe?",
     [
      "ever",
      "already",
      "yet",
      "never"
     ],
     0
    ],
    [
     "She's ______ arrived at the airport.",
     [
      "yet",
      "ever",
      "already",
      "soon"
     ],
     2
    ],
    [
     "We haven't seen that movie ______.",
     [
      "yet",
      "just",
      "already",
      "ever"
     ],
     0
    ],
    [
     "They have ______ gone out to eat.",
     [
      "ever",
      "just",
      "yet",
      "since"
     ],
     1
    ],
    [
     "I've ______ told you the news.",
     [
      "yet",
      "just",
      "ever",
      "since"
     ],
     1
    ],
    [
     "She ______ her homework already.",
     [
      "finished",
      "has finished",
      "finish",
      "finishing"
     ],
     1
    ],
    [
     "They ______ to London three times.",
     [
      "have been",
      "has been",
      "were",
      "are"
     ],
     0
    ],
    [
     "I ______ this movie before.",
     [
      "see",
      "saw",
      "have seen",
      "seeing"
     ],
     2
    ],
    [
     "______ you ever visited Paris?",
     [
      "Did",
      "Do",
      "Have",
      "Has"
     ],
     2
    ]
   ]
  },
  {
   "t": "write",
   "title": "Write a paragraph of (50) words:",
   "prompt": "Outdoor and Indoor Games",
   "words": "excitement – favorite – fun – video games – hide and seek",
   "model": "There are many outdoor and indoor games. My favorite outdoor game is hide and seek. I love the excitement when my friends are looking for me! Football is also fun. When it rains, we stay inside and play board games or video games. I think outdoor games are better because they keep us active and healthy."
  },
  {
   "h": "Model Test (4)"
  },
  {
   "t": "listen",
   "title": "Listen and answer the questions:",
   "text": "Last Saturday, Sara went to the park with her best friend. They played football and rode their bikes. After that, they had a picnic under a big tree. Sara ate a cheese sandwich and drank apple juice. The weather was sunny and warm. They were very happy and went home on Sunday.",
   "qa": [
    [
     "Who went to the park with Sara?",
     "Her best friend."
    ],
    [
     "What did they ride?",
     "Their bikes."
    ],
    [
     "What sandwich did Sara eat?",
     "A cheese sandwich."
    ],
    [
     "How was the weather?",
     "It was sunny and warm."
    ]
   ]
  },
  {
   "t": "cloze",
   "title": "Read and complete the text with words from the box:",
   "box": [
    "post",
    "upload",
    "blog",
    "designs",
    "vlog"
   ],
   "text": "Hi, I'm Em. I'm crazy about building things, so I decided to start a (1) ______ about it. At the moment, I write a new (2) ______ every week. I (3) ______ photos of my (4) ______. I also include links to websites with more ideas for building.",
   "answers": [
    "blog",
    "post",
    "upload",
    "designs"
   ],
   "extra": "vlog (extra word)"
  },
  {
   "t": "read",
   "title": "Read the text and answer the questions:",
   "heading": "Nada's Digital Comics",
   "text": "Nada loves drawing digital comics. But there is a problem: in Nada's house there is only one computer, so Nada and her brother Ahmed have to share. One day Nada was working on the computer. “My turn,” Ahmed said. “What? No, I'm still working!” shouted Nada. Their mom came and told Nada that Ahmed needed the computer for his homework. Nada had an idea: the library has computers. From then on, Nada spends all her free time in the library, working on her digital comics.",
   "mcq": [
    [
     "Ahmed is Nada's ______.",
     [
      "friend",
      "father",
      "cousin",
      "brother"
     ],
     3
    ],
    [
     "Nada loves drawing ______.",
     [
      "pictures",
      "digital comics",
      "trees",
      "people"
     ],
     1
    ]
   ],
   "qa": [
    [
     "How many computers does Nada have in her house?",
     "Only one computer."
    ],
    [
     "Where does Nada spend all her free time?",
     "In the library."
    ]
   ]
  },
  {
   "t": "mcq",
   "title": "Choose the correct answer from a, b, c or d:",
   "items": [
    [
     "______ is the ability to think of new ideas, stories or pictures in your mind.",
     [
      "Craft",
      "Imagination",
      "Drama",
      "Leisure"
     ],
     1
    ],
    [
     "You can ______ photos and links.",
     [
      "play",
      "click",
      "upload",
      "imagine"
     ],
     2
    ],
    [
     "Have you ______ written something online?",
     [
      "since",
      "never",
      "ever",
      "for"
     ],
     2
    ],
    [
     "I have ______ played football.",
     [
      "ever",
      "never",
      "since",
      "for"
     ],
     1
    ]
   ]
  },
  {
   "t": "qa",
   "title": "Put the words in the correct order to make sentences:",
   "items": [
    [
     "ever – Have – seen – octopus – an – you?",
     "Have you ever seen an octopus?"
    ],
    [
     "have – origami – I – an – done – never.",
     "I have never done an origami. (Better English: I have never done origami.)"
    ]
   ]
  },
  {
   "t": "write",
   "title": "Write a paragraph of (50) words:",
   "prompt": "How do you entertain yourself?",
   "words": "board games – craft – post – origami",
   "model": "I entertain myself in many ways. In my free time, I love making origami animals from colored paper. I also enjoy crafts, like making bracelets for my friends. At the weekend, my family plays board games together. Sometimes I take photos of my origami and post them on my class blog. I never feel bored!"
  }
 ]
}
