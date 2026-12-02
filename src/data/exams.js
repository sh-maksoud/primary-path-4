// Exam-style practice (external-book format) with model answers.
// choose: [question, [a,b,c,d], correctIndex]
// complete: { box: [...], items: [[sentence, answer]] }
// correct: [[wrong sentence, corrected sentence]]
// rewrite: [[instruction / sentence, answer]]
// passage: { title, text, mcq: [[q, opts, idx]], questions: [[q, a]] }
// dialogue: [[line with gap, answer]]

export const exams = {
  1: {
    choose: [
      ["While I ______ my homework, the lights went out.", ["did", "was doing", "do", "am doing"], 1],
      ["She ______ her phone while she was running.", ["was dropping", "drops", "dropped", "drop"], 2],
      ["If you ______ to ten, you will calm down.", ["count", "will count", "counted", "counting"], 0],
      ["If it rains, we ______ at home.", ["stay", "stayed", "will stay", "staying"], 2],
      ["He felt ______ when he forgot his lines in the play.", ["lucky", "embarrassed", "proud", "relieved"], 1],
      ["The little boy had a ______ because he wanted candy.", ["hug", "tantrum", "smile", "courage"], 1],
      ["The film was really ______. I fell asleep.", ["bored", "boring", "bore", "bores"], 1],
      ["My teacher is ______. We must follow all the rules.", ["shy", "strict", "lost", "upset"], 1],
      ["They ______ football when it started to rain.", ["was playing", "were playing", "played", "are playing"], 1],
      ["Which word has the same vowel sound as “rain”?", ["head", "eight", "sea", "bread"], 1],
    ],
    complete: {
      box: ["apologize", "nervous", "relieved", "courage", "stomp"],
      items: [
        ["I always feel ______ before exams.", "nervous"],
        ["You broke his toy. You must ______.", "apologize"],
        ["It takes ______ to speak in front of the whole school.", "courage"],
        ["She was ______ when she found her lost cat.", "relieved"],
        ["Angry children sometimes ______ their feet.", "stomp"],
      ],
    },
    correct: [
      ["If it will be sunny, we will go to the beach.", "If it is sunny, we will go to the beach."],
      ["While she cooked dinner, the phone was ringing.", "While she was cooking dinner, the phone rang."],
      ["We was watching TV when Dad came home.", "We were watching TV when Dad came home."],
      ["I was very exciting about the trip.", "I was very excited about the trip."],
      ["If he don't study, he will fail.", "If he doesn't study, he will fail."],
    ],
    rewrite: [
      ["I was sleeping. The phone rang. (When)", "I was sleeping when the phone rang."],
      ["She was walking home. She saw an accident. (While)", "While she was walking home, she saw an accident."],
      ["Hurry up or you'll miss the bus. (If)", "If you don't hurry up, you'll miss the bus."],
      ["The game was exciting. (Begin: We were …)", "We were excited about the game."],
      ["If you don't study, you'll fail. (Unless)", "Unless you study, you'll fail."],
    ],
    dialogue: [
      ["A: Why are you upset, Omar?  B: ______", "Because I lost my favorite pen."],
      ["A: What were you doing when the lights went out?  B: ______", "I was reading a story."],
      ["A: What will you do if it rains tomorrow?  B: ______", "If it rains, I will stay at home and play board games."],
    ],
    passage: {
      title: "Lina's First Day",
      text: "Lina's family moved to a new city last summer. On her first day at the new school, she felt very nervous. While she was looking for her classroom, she got lost in a long corridor. She was almost crying when a girl with a big smile came up to her. “I'm Hana. Follow me!” she said. Hana took Lina to the classroom and showed her where to sit. At break time, they ate their sandwiches together and laughed a lot. When Lina got home, she hugged her mom and said, “I was so worried, but now I'm relieved. I have a new friend!”",
      mcq: [
        ["How did Lina feel on her first day?", ["proud", "nervous", "bored", "angry"], 1],
        ["What happened while Lina was looking for her classroom?", ["She met her teacher", "She got lost", "She fell over", "She lost her bag"], 1],
        ["Who helped Lina?", ["her mom", "a teacher", "Hana", "her brother"], 2],
      ],
      questions: [
        ["When did Lina's family move?", "Last summer."],
        ["What did Hana and Lina do at break time?", "They ate their sandwiches together and laughed."],
        ["Why did Lina feel relieved at the end?", "Because she made a new friend."],
        ["Find a word in the text that means “worried and a little afraid”.", "nervous"],
      ],
    },
  },

  2: {
    choose: [
      ["The astronaut taught ______ Russian.", ["himself", "hisself", "herself", "itself"], 0],
      ["We enjoyed ______ at the space museum.", ["ourself", "ourselves", "themselves", "yourselves"], 1],
      ["The robot can switch ______ off.", ["himself", "itself", "themselves", "myself"], 1],
      ["Jupiter is ______ than Earth.", ["big", "biger", "bigger", "more big"], 2],
      ["Space travel is ______ than flying.", ["dangerouser", "more dangerous", "most dangerous", "dangerous"], 1],
      ["My test result was ______ than yours.", ["good", "gooder", "better", "best"], 2],
      ["The moon ______ the Earth.", ["launches", "orbits", "lands", "floats"], 1],
      ["She wants to be ______ astronaut.", ["a", "an", "the", "—"], 1],
      ["______ sun is a star.", ["A", "An", "The", "—"], 2],
      ["Which word has the long e sound?", ["head", "bread", "green", "great"], 2],
    ],
    complete: {
      box: ["gravity", "satellite", "launch", "constellation", "float"],
      items: [
        ["They will ______ the rocket at noon.", "launch"],
        ["Astronauts ______ in space because there is little gravity.", "float"],
        ["______ keeps us on the ground.", "Gravity"],
        ["A ______ helps us use GPS.", "satellite"],
        ["The Great Bear is a famous ______.", "constellation"],
      ],
    },
    correct: [
      ["He hurt hisself while playing.", "He hurt himself while playing."],
      ["Mars is more small than Earth.", "Mars is smaller than Earth."],
      ["Venus is hoter than Mars.", "Venus is hotter than Mars."],
      ["They made the model theirselves.", "They made the model themselves."],
      ["She is taller then her sister.", "She is taller than her sister."],
    ],
    rewrite: [
      ["Earth is hotter than Mars. (Mars is …)", "Mars is colder than Earth. / Mars is less hot than Earth."],
      ["Nobody helped me. I did it alone. (myself)", "I did it by myself."],
      ["A bike is slower than a car. (A car …)", "A car is faster than a bike."],
      ["The moon is less bright than the sun. (The sun …)", "The sun is brighter than the moon."],
      ["I saw a rocket. It was huge. (use a / the)", "I saw a rocket. The rocket was huge."],
    ],
    dialogue: [
      ["A: Who made this model rocket?  B: ______", "I made it myself."],
      ["A: Which is bigger, Earth or Jupiter?  B: ______", "Jupiter is bigger than Earth."],
      ["A: What do astronauts do on the space station?  B: ______", "They live there and do scientific experiments."],
    ],
    passage: {
      title: "A Night at the Observatory",
      text: "Last Friday, Adam's class visited an observatory in the desert. The sky there is darker than in the city, so you can see more stars. A scientist showed them a big telescope. First, they observed the moon. Its surface looked gray and full of holes called craters. Then they looked at Saturn and saw its beautiful rings. The scientist told them that Saturn is much bigger than Earth, but it is lighter than water! Adam was surprised. Before they left, the children found three famous constellations by themselves. Adam said, “When I grow up, I want to be an astronaut.”",
      mcq: [
        ["Why can you see more stars in the desert?", ["It's hotter", "The sky is darker", "There are more telescopes", "It's closer to the moon"], 1],
        ["What did they see around Saturn?", ["moons", "craters", "rings", "asteroids"], 2],
        ["The word “observed” means ______.", ["watched carefully", "launched", "landed", "orbited"], 0],
      ],
      questions: [
        ["What did the moon's surface look like?", "It looked gray and full of craters."],
        ["What surprised Adam?", "That Saturn is lighter than water."],
        ["What did the children find by themselves?", "Three famous constellations."],
        ["Find a reflexive pronoun in the text.", "themselves"],
      ],
    },
  },

  3: {
    choose: [
      ["Have you ever ______ a drone?", ["fly", "flew", "flown", "flying"], 2],
      ["______ your sister ever made an animation?", ["Have", "Has", "Did", "Does"], 1],
      ["Have they ever been to a robot show? – Yes, they ______.", ["did", "have", "has", "were"], 1],
      ["People ______ write letters, but now they send emails.", ["use to", "used to", "using to", "uses to"], 1],
      ["We didn't ______ have smartphones when I was young.", ["used to", "use to", "uses", "using"], 1],
      ["Did you ______ play with toy cars?", ["use to", "used to", "uses to", "using to"], 0],
      ["A photo you take of yourself is a ______.", ["selfie", "screen", "sensor", "software"], 0],
      ["I'm interested ______ technology.", ["at", "in", "of", "on"], 1],
      ["She's very good ______ programming.", ["in", "at", "of", "with"], 1],
      ["Which word has the long o sound?", ["cow", "how", "coat", "now"], 2],
    ],
    complete: {
      box: ["invention", "allow", "app", "puzzled", "manufacturer"],
      items: [
        ["The telephone was an important ______.", "invention"],
        ["My parents don't ______ me to play games after 9 p.m.", "allow"],
        ["I learn new words with an English ______.", "app"],
        ["He looked ______. He didn't understand the instructions.", "puzzled"],
        ["The ______ makes thousands of tablets every day.", "manufacturer"],
      ],
    },
    correct: [
      ["Have you ever saw a real robot?", "Have you ever seen a real robot?"],
      ["Has they ever used a 3D printer?", "Have they ever used a 3D printer?"],
      ["I didn't used to like vegetables.", "I didn't use to like vegetables."],
      ["She use to play the piano.", "She used to play the piano."],
      ["I'm afraid from spiders.", "I'm afraid of spiders."],
    ],
    rewrite: [
      ["My grandpa wrote letters in the past, but he doesn't now. (used to)", "My grandpa used to write letters."],
      ["I wasn't afraid of the dark when I was little. (didn't use to)", "I didn't use to be afraid of the dark."],
      ["you / ever / use / a smartwatch? (make a question)", "Have you ever used a smartwatch?"],
      ["Did you watch cartoons when you were five? (use to)", "Did you use to watch cartoons when you were five?"],
      ["I like robots very much. (interested)", "I'm very interested in robots."],
    ],
    dialogue: [
      ["A: Have you ever made a video?  B: ______", "Yes, I have. I made one for my school project."],
      ["A: ______  B: No, I didn't. I used to play outside.", "Did you use to play video games when you were young?"],
      ["A: What do you think about technology?  B: ______", "I think it's useful, but we shouldn't use screens too much."],
    ],
    passage: {
      title: "Grandma's Old Phone",
      text: "Yesterday, Nour found an old phone in her grandma's cupboard. It was big and heavy, with a long cable. “Grandma, did you use to call people with this?” she asked. “Yes, I did,” Grandma smiled. “We didn't use to have mobile devices. We had one phone at home for the whole family, and we used to write letters to our friends.” Nour was surprised. “Have you ever sent a selfie?” she asked. “Not yet!” said Grandma. So Nour showed her how to take a selfie and send it with an app. Grandma laughed and said, “Technology is amazing, but I still love letters.”",
      mcq: [
        ["Where did Nour find the old phone?", ["in a shop", "in the cupboard", "at school", "under the bed"], 1],
        ["The old phone was ______.", ["small and light", "big and heavy", "a smartphone", "broken"], 1],
        ["What did Nour teach Grandma?", ["to write letters", "to take a selfie", "to call people", "to cook"], 1],
      ],
      questions: [
        ["How many phones did Grandma's family use to have?", "One phone for the whole family."],
        ["How did Grandma use to contact her friends?", "She used to write letters."],
        ["Has Grandma ever sent a selfie before?", "No, she hasn't."],
        ["Find a sentence with “used to” in the text.", "We used to write letters to our friends."],
      ],
    },
  },

  4: {
    choose: [
      ["Have you ______ been in a school play?", ["never", "ever", "yet", "just"], 1],
      ["I have ______ tried origami. I'd like to try it.", ["ever", "never", "yet", "already"], 1],
      ["She has just ______ her new vlog.", ["upload", "uploaded", "uploading", "uploads"], 1],
      ["Have you finished your project ______?", ["already", "just", "yet", "ever"], 2],
      ["We've ______ seen this film. Let's watch another one.", ["yet", "already", "ever", "never"], 1],
      ["He hasn't rehearsed his part ______.", ["already", "just", "yet", "never"], 2],
      ["I don't like board games, and my brother doesn't, ______.", ["too", "also", "either", "yet"], 2],
      ["She sings well, and she dances well, ______.", ["either", "too", "yet", "already"], 1],
      ["Please ______. The baby is asleep.", ["scream", "whisper", "shout", "rant"], 1],
      ["Which word has the same sound as “moon”?", ["book", "blue", "cook", "foot"], 1],
    ],
    complete: {
      box: ["rehearse", "collect", "lonely", "comment", "leisure"],
      items: [
        ["What do you do in your ______ time?", "leisure"],
        ["My uncle likes to ______ old coins.", "collect"],
        ["We ______ the play every day before the show.", "rehearse"],
        ["She felt ______ after her best friend moved away.", "lonely"],
        ["Leave a kind ______ under my blog post.", "comment"],
      ],
    },
    correct: [
      ["I haven't never written a blog.", "I have never written a blog."],
      ["She has posted just a photo.", "She has just posted a photo."],
      ["Have you yet finished your homework?", "Have you finished your homework yet?"],
      ["He has already went to the drama club.", "He has already gone to the drama club."],
      ["I can't swim, and Ali can't swim, too.", "I can't swim, and Ali can't swim, either."],
    ],
    rewrite: [
      ["I have never seen a magic show. (Begin: Have you …?)", "Have you ever seen a magic show?"],
      ["The show started one minute ago. (just)", "The show has just started."],
      ["I haven't uploaded the video. (yet)", "I haven't uploaded the video yet."],
      ["She finished the puzzle quickly before we expected. (already)", "She has already finished the puzzle."],
      ["Omar likes crafts. Sara likes crafts. (too)", "Omar likes crafts, and Sara does, too. / Sara likes crafts, too."],
    ],
    dialogue: [
      ["A: Have you ever acted in a play?  B: ______", "Yes, I have. I was a king in our school play."],
      ["A: Have you finished your blog post yet?  B: ______", "Yes, I've just finished it."],
      ["A: What's your favorite hobby?  B: ______", "My favorite hobby is collecting stamps."],
    ],
    passage: {
      title: "Yusuf's Craft Vlog",
      text: "Yusuf is eleven and he has a vlog about crafts. He has already made more than thirty videos. In his videos, he shows how to make paper animals, bookmarks and simple toys from old boxes. Last week, he uploaded a video about origami frogs, and more than two hundred people watched it! Yusuf has never shown his face in his videos – his parents say it's safer online. He reads the comments with his dad. “I've just started a new series about recycling,” Yusuf says. “I haven't finished the first video yet, but I'm very excited about it.”",
      mcq: [
        ["Yusuf's vlog is about ______.", ["cooking", "crafts", "sports", "games"], 1],
        ["How many videos has Yusuf made?", ["thirty", "more than thirty", "two hundred", "eleven"], 1],
        ["Why doesn't Yusuf show his face?", ["He is shy", "It's safer online", "He has no camera", "He doesn't like it"], 1],
      ],
      questions: [
        ["What was his video about last week?", "Origami frogs."],
        ["Who reads the comments with Yusuf?", "His dad."],
        ["What has Yusuf just started?", "A new series about recycling."],
        ["Find a sentence with “yet” in the text.", "I haven't finished the first video yet."],
      ],
    },
  },

  5: {
    choose: [
      ["I've lived in this city ______ 2018.", ["for", "since", "ago", "yet"], 1],
      ["She has played tennis ______ five years.", ["since", "for", "ago", "already"], 1],
      ["How long ______ you known your best friend?", ["did", "do", "have", "has"], 2],
      ["We ______ the Egyptian Museum last month.", ["have visited", "visited", "visit", "has visited"], 1],
      ["My grandpa ______ old coins for forty years.", ["collected", "has collected", "collects", "is collecting"], 1],
      ["When ______ you start school?", ["have", "did", "has", "were"], 1],
      ["Cacao beans were used as ______ long ago.", ["currency", "flavor", "century", "basement"], 0],
      ["This diamond isn't real. It's ______.", ["bitter", "fake", "chilly", "messy"], 1],
      ["A hundred years is a ______.", ["thousand", "century", "layer", "heap"], 1],
      ["Which word has the long i sound?", ["big", "night", "sit", "fish"], 1],
    ],
    complete: {
      box: ["explorer", "preserve", "bitter", "reveal", "basement"],
      items: [
        ["Dark chocolate tastes a little ______.", "bitter"],
        ["Museums ______ old objects for the future.", "preserve"],
        ["The ______ sailed to a new land.", "explorer"],
        ["We keep old boxes in the ______.", "basement"],
        ["The X-ray will ______ what is inside the statue.", "reveal"],
      ],
    },
    correct: [
      ["I have visited Luxor last summer.", "I visited Luxor last summer."],
      ["She has lived here since three years.", "She has lived here for three years."],
      ["How long do you know Mona?", "How long have you known Mona?"],
      ["I know him since 2019.", "I have known him since 2019."],
      ["When have you moved here?", "When did you move here?"],
    ],
    rewrite: [
      ["I started learning English five years ago. (for)", "I have learned English for five years."],
      ["We moved to this flat in 2020. (since)", "We have lived in this flat since 2020."],
      ["She bought her bike two months ago. (had)", "She has had her bike for two months."],
      ["They have been friends for six years. (How long …?)", "How long have they been friends?"],
      ["Why do people visit Luxor? (answer with Because)", "Because it has many historical sites."],
    ],
    dialogue: [
      ["A: How long have you studied at this school?  B: ______", "I've studied here since Grade 1."],
      ["A: When did you visit the pyramids?  B: ______", "I visited them last winter."],
      ["A: Why don't you like history?  B: ______", "Because I find dates difficult to remember."],
    ],
    passage: {
      title: "The Old Mosaic",
      text: "In 2019, workers in Alexandria were building a new road when they found a beautiful Roman mosaic under the ground. It showed a dog sitting next to a broken vase. Historians think it is about 2,000 years old. Since then, experts have worked very carefully to clean and preserve it. They have used soft brushes and special machines. The mosaic has been in the museum for three years now, and thousands of visitors have seen it. “Every small stone tells us something about how people lived centuries ago,” says one historian.",
      mcq: [
        ["Where did workers find the mosaic?", ["in Luxor", "under a new road in Alexandria", "in a basement", "in Rome"], 1],
        ["What does the mosaic show?", ["a cat", "a dog and a vase", "a ship", "a king"], 1],
        ["How old is the mosaic?", ["200 years", "2,000 years", "20 years", "3 years"], 1],
      ],
      questions: [
        ["When did the workers find the mosaic?", "In 2019."],
        ["What have experts used to clean it?", "Soft brushes and special machines."],
        ["How long has the mosaic been in the museum?", "For three years."],
        ["Find a word in the text that means “keep safe”.", "preserve"],
      ],
    },
  },

  6: {
    choose: [
      ["______ in my class likes pizza.", ["Anyone", "Everyone", "Nothing", "Anywhere"], 1],
      ["Is there ______ in the fridge?", ["something", "anything", "nothing", "everything"], 1],
      ["I looked ______ for my keys, but I couldn't find them.", ["everywhere", "anything", "nobody", "something"], 0],
      ["There's ______ at the door. Can you open it?", ["anyone", "someone", "nobody", "everything"], 1],
      ["Milk is a dairy product, ______?", ["is it", "isn't it", "doesn't it", "wasn't it"], 1],
      ["You don't eat meat, ______?", ["don't you", "do you", "are you", "aren't you"], 1],
      ["Your mom grows tomatoes, ______?", ["isn't she", "doesn't she", "does she", "don't she"], 1],
      ["Fruit and vegetables from farmers are called ______.", ["produce", "pests", "fangs", "labels"], 0],
      ["Choose the correct order:", ["a red delicious apple", "a delicious red apple", "an apple red delicious", "a red apple delicious"], 1],
      ["Which word has the same oo sound as “book”?", ["moon", "food", "good", "spoon"], 2],
    ],
    complete: {
      box: ["leftovers", "spoil", "import", "harmless", "orchard"],
      items: [
        ["We pick oranges in my uncle's ______.", "orchard"],
        ["Some countries ______ wheat from abroad.", "import"],
        ["Fish will ______ if you leave it out of the fridge.", "spoil"],
        ["We ate the ______ from dinner for lunch the next day.", "leftovers"],
        ["Don't be scared. That spider is ______.", "harmless"],
      ],
    },
    correct: [
      ["Everybody are ready for the trip.", "Everybody is ready for the trip."],
      ["I didn't buy nothing at the market.", "I didn't buy anything at the market."],
      ["She likes cheese, isn't she?", "She likes cheese, doesn't she?"],
      ["They went to the farm, don't they?", "They went to the farm, didn't they?"],
      ["I bought a green big bag.", "I bought a big green bag."],
    ],
    rewrite: [
      ["I don't have anything to eat. (nothing)", "I have nothing to eat."],
      ["All the students passed the test. (Everyone)", "Everyone passed the test."],
      ["Ali can cook pasta. (add a tag question)", "Ali can cook pasta, can't he?"],
      ["There isn't anybody in the kitchen. (nobody)", "There is nobody in the kitchen."],
      ["(old / wooden / lovely) table → put in order", "a lovely old wooden table"],
    ],
    dialogue: [
      ["A: Bananas go bad quickly, don't they?  B: ______", "Yes, they do. Keep them in a cool place."],
      ["A: Is there anything to drink?  B: ______", "Yes, there's some fresh orange juice in the fridge."],
      ["A: Where does cheese come from?  B: ______", "It comes from milk. It's a dairy product."],
    ],
    passage: {
      title: "From the Farm to Your Table",
      text: "Mr. Samir has a small farm near Mansoura. He grows tomatoes in a greenhouse and has an orchard with lemon and orange trees. Every morning, he picks fresh produce and takes it to the local market. “Everyone wants fresh food, don't they?” he says. Mr. Samir doesn't use dangerous chemicals. Instead, he uses ladybirds to eat the pests on his plants. Nothing goes to waste on his farm: fruit that is too soft becomes jam, and the leftovers feed his chickens. Many families buy from him because his food is local, healthy and tasty.",
      mcq: [
        ["Where does Mr. Samir grow tomatoes?", ["in an orchard", "in a greenhouse", "in the market", "in a plantation"], 1],
        ["What eats the pests on his plants?", ["chickens", "ladybirds", "chemicals", "cats"], 1],
        ["What happens to fruit that is too soft?", ["It becomes jam", "He throws it away", "He sells it", "He imports it"], 0],
      ],
      questions: [
        ["Where does Mr. Samir sell his produce?", "At the local market."],
        ["What do his chickens eat?", "The leftovers."],
        ["Why do many families buy from him?", "Because his food is local, healthy and tasty."],
        ["Find a tag question in the text.", "Everyone wants fresh food, don't they?"],
      ],
    },
  },

  7: {
    choose: [
      ["______ the river overflowed, it flooded the fields.", ["When", "Since", "Yet", "For"], 0],
      ["Wash your hands ______ you eat.", ["after", "before", "as", "since"], 1],
      ["When it ______, the streets get wet.", ["will rain", "rains", "rained", "raining"], 1],
      ["Long ago, people ______ carry water from the river.", ["have to", "had to", "must", "has to"], 1],
      ["It was a holiday, so we didn't ______ go to school.", ["had to", "have to", "has to", "must"], 1],
      ["______ you have to wear a uniform at your old school?", ["Do", "Did", "Had", "Have"], 1],
      ["Water ______ very valuable in the desert.", ["are", "is", "were", "have"], 1],
      ["A wall that holds back river water is a ______.", ["bridge", "dam", "ditch", "wave"], 1],
      ["To use less water = to ______ water.", ["erode", "conserve", "involve", "pump"], 1],
      ["Which letter is silent in “knife”?", ["k", "n", "f", "i"], 0],
    ],
    complete: {
      box: ["irrigation", "island", "wasteland", "roots", "water shortage"],
      items: [
        ["Farmers need ______ to grow crops in dry places.", "irrigation"],
        ["Zamalek is an ______ in the Nile.", "island"],
        ["Tree ______ hold the soil together.", "roots"],
        ["Nothing grew on the dry ______.", "wasteland"],
        ["Some countries have a ______ because it rarely rains.", "water shortage"],
      ],
    },
    correct: [
      ["When it will rain, we will stay inside.", "When it rains, we will stay inside."],
      ["We didn't had to pay for the tickets.", "We didn't have to pay for the tickets."],
      ["Did you had to walk to school?", "Did you have to walk to school?"],
      ["The water in the canal are dirty.", "The water in the canal is dirty."],
      ["She had to cleaned her room yesterday.", "She had to clean her room yesterday."],
    ],
    rewrite: [
      ["It was necessary for us to walk home. (had to)", "We had to walk home."],
      ["It wasn't necessary to bring water. (didn't have to)", "We didn't have to bring water."],
      ["The rain stopped. Then we went out. (After)", "After the rain stopped, we went out."],
      ["First, boil the water. Then drink it. (before)", "Boil the water before you drink it."],
      ["Yesterday I must study for the test. (correct it)", "Yesterday I had to study for the test."],
    ],
    dialogue: [
      ["A: What did you have to do yesterday?  B: ______", "I had to help my dad clean the garden."],
      ["A: How can we save water at home?  B: ______", "We can turn off the tap while we brush our teeth."],
      ["A: Why is the High Dam important?  B: ______", "Because it controls the Nile floods and stores water."],
    ],
    passage: {
      title: "The Village Well",
      text: "Thirty years ago, there was no water supply in Grandpa Hassan's village. Every morning, the children had to walk two kilometers to the canal with big containers. When they got home, their mothers boiled the water before they used it. In summer, there was often a water shortage, and the fields became dry. Then the village built a well with an electric pump. After that, life changed. The children didn't have to carry water anymore, so they had more time for school. Today the village has green fields, and Grandpa always says, “Don't waste a drop – water is more valuable than gold.”",
      mcq: [
        ["How far did the children walk for water?", ["one kilometer", "two kilometers", "thirty kilometers", "five kilometers"], 1],
        ["What did mothers do before using the water?", ["froze it", "boiled it", "sold it", "pumped it"], 1],
        ["What did the village build?", ["a dam", "a bridge", "a well with a pump", "a canal"], 2],
      ],
      questions: [
        ["What did the children have to carry?", "Big containers of water."],
        ["What happened in summer?", "There was often a water shortage and the fields became dry."],
        ["How did the well help the children?", "They didn't have to carry water, so they had more time for school."],
        ["Find a sentence with “had to” in the text.", "Every morning, the children had to walk two kilometers to the canal."],
      ],
    },
  },

  8: {
    choose: [
      ["I enjoy ______ number puzzles.", ["to solve", "solving", "solve", "solved"], 1],
      ["We want ______ a model of a sundial.", ["making", "to make", "make", "made"], 1],
      ["She finished ______ the wall.", ["to measure", "measuring", "measure", "measured"], 1],
      ["They decided ______ the science museum.", ["visiting", "to visit", "visit", "visited"], 1],
      ["Do you mind ______ the window?", ["to open", "opening", "open", "opened"], 1],
      ["I'm good at ______.", ["multiply", "to multiply", "multiplying", "multiplied"], 2],
      ["______ it was cold, we went swimming.", ["Because", "Although", "So", "But"], 1],
      ["5 × 4 = 20. Here we ______ 5 by 4.", ["delete", "multiply", "afford", "measure"], 1],
      ["A clock that uses the sun's shadow is a ______.", ["socket", "sundial", "shovel", "cube"], 1],
      ["Which letter is silent in “climb”?", ["c", "l", "m", "b"], 3],
    ],
    complete: {
      box: ["afford", "sequence", "symmetry", "distance", "rusty"],
      items: [
        ["2, 4, 6, 8 is a number ______.", "sequence"],
        ["The ______ from Cairo to Mansoura is about 120 km.", "distance"],
        ["We can't ______ a new car. It's too expensive.", "afford"],
        ["A butterfly's wings have perfect ______.", "symmetry"],
        ["The old gate is ______ because it stayed in the rain.", "rusty"],
      ],
    },
    correct: [
      ["I enjoy to play chess with my dad.", "I enjoy playing chess with my dad."],
      ["She wants learning French.", "She wants to learn French."],
      ["Although it was raining, but we played outside.", "Although it was raining, we played outside."],
      ["We need to went to the shop.", "We need to go to the shop."],
      ["I can to multiply big numbers.", "I can multiply big numbers."],
    ],
    rewrite: [
      ["The test was hard. I passed it. (Although)", "Although the test was hard, I passed it."],
      ["I like doing puzzles very much. (enjoy)", "I really enjoy doing puzzles."],
      ["He promised. He will help me. (promise + to)", "He promised to help me."],
      ["I don't have enough money for this bike. (afford)", "I can't afford this bike."],
      ["She stopped. She didn't eat sweets anymore. (stopped + ing)", "She stopped eating sweets."],
    ],
    dialogue: [
      ["A: What do you enjoy doing at the weekend?  B: ______", "I enjoy playing board games with my family."],
      ["A: What do you want to be in the future?  B: ______", "I want to be an engineer."],
      ["A: What's next: 3, 6, 12, 24 …?  B: ______", "48, because each number is double the one before."],
    ],
    passage: {
      title: "The Rice and the Chessboard",
      text: "Long ago, a clever man invented the game of chess. The king loved playing it, so he decided to give the man a prize. “What do you want?” asked the king. The man asked for one grain of rice on the first square of the chessboard, two grains on the second, four on the third, and so on – doubling the number each time. The king laughed and agreed to pay. But soon his helpers stopped counting. Although they used all the rice in the kingdom, it wasn't enough! By the 64th square, the quantity was bigger than all the rice in the world. The king learned an important lesson about numbers.",
      mcq: [
        ["Why did the king want to give the man a prize?", ["He was poor", "He invented chess", "He was a farmer", "He counted rice"], 1],
        ["How many grains were on the third square?", ["three", "four", "six", "eight"], 1],
        ["How many squares are on a chessboard?", ["32", "48", "64", "100"], 2],
      ],
      questions: [
        ["What did the man ask for?", "One grain of rice on the first square, then double the number on each square."],
        ["Why did the king laugh?", "Because he thought it was a very small prize."],
        ["Was all the rice in the kingdom enough?", "No, it wasn't."],
        ["Find a verb + gerund in the text.", "loved playing / stopped counting"],
      ],
    },
  },

  9: {
    choose: [
      ["How ______ fossils did Mary Anning find?", ["much", "many", "little", "a little"], 1],
      ["There isn't ______ water in the bottle.", ["many", "much", "a few", "few"], 1],
      ["I need ______ minutes to finish.", ["a little", "a few", "much", "any"], 1],
      ["Could I have ______ milk in my tea, please?", ["a few", "a little", "many", "few"], 1],
      ["A geologist is a scientist ______ studies rocks.", ["which", "who", "where", "what"], 1],
      ["This is the cave ______ they found the bones.", ["who", "which", "where", "when"], 2],
      ["A turtle has a shell ______ protects it.", ["who", "which", "where", "whose"], 1],
      ["The view from the mountain was ______!", ["harsh", "breathtaking", "fierce", "tough"], 1],
      ["The waterfall ______ amazing.", ["is looking", "looks", "look", "are looking"], 1],
      ["Choose the correct homophone: I can ______ the sea.", ["sea", "see", "si", "cee"], 1],
    ],
    complete: {
      box: ["skeleton", "reptile", "herd", "marine", "warrior"],
      items: [
        ["A crocodile is a ______.", "reptile"],
        ["We saw a dinosaur ______ at the museum.", "skeleton"],
        ["Dolphins are ______ animals.", "marine"],
        ["A ______ of zebras ran across the plain.", "herd"],
        ["The brave ______ protected his tribe.", "warrior"],
      ],
    },
    correct: [
      ["How much fossils are in the museum?", "How many fossils are in the museum?"],
      ["There are a little rocks on the beach.", "There are a few rocks on the beach."],
      ["The girl which found the fossil was Mary.", "The girl who found the fossil was Mary."],
      ["I saw a lizard which it was green.", "I saw a lizard which was green."],
      ["I am knowing a lot about dinosaurs.", "I know a lot about dinosaurs."],
    ],
    rewrite: [
      ["I met a boy. He collects fossils. (who)", "I met a boy who collects fossils."],
      ["This is the beach. Mary found fossils there. (where)", "This is the beach where Mary found fossils."],
      ["I read a book. It was about giants. (which)", "I read a book which was about giants."],
      ["There are a lot of stars tonight. (How …?)", "How many stars are there tonight?"],
      ["I don't have much time. (a little)", "I have only a little time."],
    ],
    dialogue: [
      ["A: What is a fossil?  B: ______", "It's the remains of a plant or animal which lived long ago, preserved in rock."],
      ["A: How many legs does a spider have?  B: ______", "It has eight legs."],
      ["A: Who was Finn MacCool?  B: ______", "He was a giant who lived in Ireland in an old legend."],
    ],
    passage: {
      title: "The Whale Valley",
      text: "In the Egyptian desert, there is an incredible place called Wadi Al-Hitan, or the Whale Valley. Millions of years ago, this desert was under the sea. Today, visitors can see many skeletons of ancient whales which lived there long ago. Some of these whales had small back legs! Geologists who investigate the valley say it shows how whales changed over time. Not many places in the world have so many marine fossils. There isn't much shade in the valley, so visitors should bring a hat and a lot of water. It's a breathtaking place where the past comes to life.",
      mcq: [
        ["What does “Wadi Al-Hitan” mean?", ["the Fossil Desert", "the Whale Valley", "the Sea Garden", "the Rock Valley"], 1],
        ["What was the desert millions of years ago?", ["a forest", "a mountain", "the sea", "a lake"], 2],
        ["What surprising thing did some whales have?", ["spikes", "armor", "small back legs", "wings"], 2],
      ],
      questions: [
        ["What can visitors see in the valley?", "Skeletons of ancient whales."],
        ["What do geologists say the valley shows?", "How whales changed over time."],
        ["Why should visitors bring a hat?", "Because there isn't much shade."],
        ["Find a relative pronoun in the text.", "which / who / where"],
      ],
    },
  },
}
