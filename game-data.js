window.GAME_DATA = {
  id: "fifteen-lights-fourth-game-live",
  revision: 3,
  draft: false,
  town: "Тайна пятнадцати огней",
  subject: "Английский язык",
  helperName: "Спарк",
  story: "В заснеженном городе погасли пятнадцать волшебных фонарей, и Новый год не может найти дорогу. Вместе со Спарком помоги жителям, верни игрушки на ёлку и зажги праздничные часы!",
  startDate: "2026-12-26",
  timeZone: "Europe/Moscow",
  assets: {},
  days: [
    ["Первый огонь", "Городские ворота", "Прислушаемся к сообщению у ворот!", "Бордовый шар со снежинкой"],
    ["Голоса города", "Радиобашня", "Поможем радиобашне поймать голоса жителей!", "Изумрудный шар со звездой"],
    ["На вокзале", "Вокзал", "Послушаем объявление и найдём нужные сведения!", "Голубой шар с сердцем"],
    ["Книги и заголовки", "Библиотека", "Найдём главную мысль в библиотеке!", "Янтарный шар с четырёхлучевой искрой"],
    ["Секрет обсерватории", "Обсерватория", "Внимательно прочитаем историю под светом полумесяца!", "Сиреневый шар с полумесяцем"],
    ["Остановившиеся часы", "Часовая мастерская", "Поможем часовщику разобраться с механизмом!", "Бордовый шар с ледяной снежинкой"],
    ["Огонь на мосту", "Мост", "Найдём верную форму и вернём свет фонарю!", "Изумрудный шар с контурной искрой"],
    ["Снежинка на витрине", "Пекарня", "Заглянем в пекарню и поработаем с формами слов!", "Голубой шар со снежинкой"],
    ["Звезда театра", "Театр", "Вернём звезду театру с помощью новых слов!", "Янтарный шар со звездой"],
    ["Сердце подарка", "Лавка подарков", "Выберем слово, подходящее по смыслу!", "Сиреневый шар с сердцем"],
    ["Письмо на почте", "Почта", "Напишем ответ на письмо!", "Бордовый шар с четырёхлучевой искрой"],
    ["Дом рассказчика", "Дом рассказчика", "Приготовимся выразительно читать вслух!", "Изумрудный шар с полумесяцем"],
    ["Звонок на станцию", "Телефонная станция", "Ответим на вопросы собеседника!", "Голубой шар с ледяной снежинкой"],
    ["История на набережной", "Набережная", "Расскажем связную историю!", "Янтарный шар с контурной искрой"],
    ["Последний огонь", "Главная площадь", "Напишем ещё одно письмо и зажжём последний огонь!", "Сиреневый шар со снежинкой"]
  ].map(([title, location, helperLine, name]) => ({
    title, location, helperLine, passage: "",
    reward: {name, description: "Стеклянный шар с золотым креплением."},
    tasks: [], reserve: []
  }))
};

window.GAME_DATA.days[0].wheelQuestions = [
  'How does your family celebrate New Year? What do you usually do?',
  'Do you make New Year plans? What do you want to do next year?',
  "Do you like to stay at home or go to a party with friends on New Year's Eve? Why?",
  'What is your favorite New Year food? Do you help your parents cook?',
  'Which country do you want to visit for New Year in the future? Why?'
];
window.GAME_DATA.days[0].helperLine = 'Крути колесо, отвечай на вопросы и получи новогоднюю игрушку!';

window.GAME_DATA.days[2].title = 'Your festive tradition';
window.GAME_DATA.days[2].helperLine = 'Расскажи Спарку о своих праздничных традициях!';
window.GAME_DATA.days[2].writingTask = true;
window.GAME_DATA.days[2].letterAssignment = `Write 70–90 words about your New Year traditions and the traditions you would like to try this year. Save your answer and send the file to your teacher in your messenger.

Tell your friend about your New Year traditions: how you celebrate, who you spend the holiday with, and what you usually do. Choose one or two traditions from the lesson that you would like to try this year and explain why. Use Christmas vocabulary.

Questions to help you:
• How do you usually celebrate New Year?
• Who do you spend the holiday with?
• What do you usually eat or do?
• Which one or two traditions from the lesson would you like to try?
• Why would you like to try them?

Useful words:
• celebrate — праздновать
• tradition — традиция
• decorate the Christmas tree — украшать ёлку
• fairy lights — гирлянда
• a festive dinner — праздничный ужин
• exchange presents — обмениваться подарками
• make a wish — загадать желание
• spend time together — проводить время вместе
• I would like to try ... because ... — Я хотела бы попробовать ..., потому что ...`;

window.GAME_DATA.days[11].title = 'Sharron’s Christmas';
window.GAME_DATA.days[11].helperLine = 'Послушай рассказ Шэрон о Рождестве и её семейных традициях!';
window.GAME_DATA.days[11].tasks = [{
  format: 'match',
  audioExternalUrl: 'https://elllo.org/Audio/A0901/933-Sharron-Xmas.mp3',
  audioSourceUrl: 'https://www.elllo.org/english/0901/T933-Sharron-Holiday.htm',
  text: 'Послушай разговор Шэрон и Дая о рождественских традициях. Выбери один ответ на каждый вопрос. Два ответа лишние. Если нужно, послушай запись ещё раз.',
  left: [
    '1. What does Sharron especially enjoy about Christmas?',
    '2. What does she often do late on Christmas Eve?',
    '3. What is the main dish in the Christmas dinner she describes?',
    '4. What do some people watch on TV after Christmas dinner?',
    '5. When is Boxing Day?',
    '6. What winter activity does Sharron mention near the sea?'
  ],
  options: ['Spending time with family', 'Wrapping presents', 'Roast turkey', 'The Queen’s speech', '26 December', 'A charity swim', 'A school trip', 'Cooking pasta'],
  answer: [1,2,3,4,5,6],
  hint: 'Обрати внимание на рассказ о сочельнике, праздничном обеде и традиции на следующий день после Рождества.',
  explanation: 'Sharron enjoys family time, wraps presents on Christmas Eve and describes roast turkey for dinner. She mentions the Queen’s speech on TV. Boxing Day is 26 December, and she describes a charity swim.'
}];

window.GAME_DATA.days[14].helperLine = 'Вспомни свои каникулы и верни последнюю игрушку на ёлку!';
window.GAME_DATA.days[14].holidayChecklist = [
  {en: 'I decorated a Christmas tree.', icon: '🎄'},
  {en: 'I gave someone a present.', icon: '🎁'},
  {en: 'I received a present.', icon: '🎀'},
  {en: 'I made a wish at midnight.', icon: '🌟'},
  {en: 'I spent time with my family or friends.', icon: '❤️'},
  {en: 'I watched a holiday film.', icon: '🎬'},
  {en: 'I ate something delicious.', icon: '🍪'},
  {en: 'I listened to a holiday song.', icon: '🎵'},
  {en: 'I enjoyed the winter lights.', icon: '✨'},
  {en: 'I practised English.', icon: '📚'},
  {en: 'I completed all the Advent calendar activities.', icon: '🗓️'}
];

window.GAME_DATA.days[6].helperLine = 'Создай праздничный пост с фотографией и подписью!';
window.GAME_DATA.days[6].photoPost = {
  example: 'day11-example-corrected.png',
  instruction: `Hello! New Year is coming! Let’s make a cool post for your social media.

Your task has 2 steps:

Step 1: Take a photo 📷
Take a photo of your New Year mood. It can be:
• Your Christmas tree or room decorations.
• A cup of hot tea or coffee.
• A New Year gift or a book.
• Your pet in a festive sweater!

Step 2: Write a short text ✍️
Write a short caption for your photo (60–80 words). Answer these 3 questions:
1. What is in your photo? (Use: There is / There are...)
2. Why do you like it? (Use: I like it because... / It is...)
3. What are your plans for New Year? (Use: I want to... / I am going to...)

Helpful Words:
cozy — уютный
beautiful — красивый
fairy lights — гирлянда
atmosphere — атмосфера
to celebrate — праздновать
to make a wish — загадывать желание
delicious — вкусный`
};

window.GAME_DATA.days[7].helperLine = 'Помоги Спарку подготовить город к празднику и выучи новогодние слова!';
window.GAME_DATA.days[7].visualHunt = [
  {image:'scene_day08.jpg', place:'At the bakery · У пекарни', prompt:'Spark looks at the window. It is white, has six points and falls from the sky in winter. It is a ...', options:['snowflake','present','candle'], answer:0, found:'Snowflake — снежинка. Она украшает витрину пекарни.', hint:'Посмотри на белый узор в витрине: он похож на снежинку.'},
  {image:'scene_day08.jpg', place:'At the bakery · У пекарни', prompt:'The baker wants to make the shop look festive. She will ... the window with lights and ribbons.', options:['forget','decorate','close'], answer:1, found:'Decorate — украшать. The baker will decorate the window.', hint:'Какой глагол означает «украсить»?'},
  {image:'scene_day10.jpg', place:'At the gift shop · В лавке подарков', prompt:'Spark has chosen a box for his friend. It is a New Year ...', options:['present','snowflake','snowman'], answer:0, found:'Present — подарок. Спарк выбрал подарок для друга.', hint:'Что можно положить в подарочную коробку и подарить другу?'},
  {image:'scene_day10.jpg', place:'At the gift shop · В лавке подарков', prompt:'Before giving the present to his friend, Spark puts paper around it. He will ... the present.', options:['melt','sing','wrap'], answer:2, found:'Wrap — заворачивать или упаковывать. Spark will wrap the present.', hint:'Какой глагол означает «упаковать в бумагу»?'},
  {image:'scene_day15.jpg', place:'At the town square · На городской площади', prompt:'The clock is about to strike twelve at night. It is almost ...', options:['breakfast','midnight','summer'], answer:1, found:'Midnight — полночь. Часы скоро пробьют двенадцать.', hint:'Как по-английски называется время 12 часов ночи?'},
  {image:'scene_day15.jpg', place:'At the town square · На городской площади', prompt:'At midnight, Spark closes his eyes and hopes for something good in the new year. He makes a ...', options:['sandwich','snowflake','wish'], answer:2, found:'Make a wish — загадать желание. Пусть желание Спарка исполнится!', hint:'Вспомни выражение make a wish — загадать желание.'}
];

window.GAME_DATA.days[13].helperLine = 'Прочитай текст вслух и отправь запись учителю!';
window.GAME_DATA.days[13].recordingTitle = 'Чтение вслух: New Year';
window.GAME_DATA.days[13].recordingAssignment = `New Year is one of the most popular holidays all over the world. People have been celebrating it for thousands of years. In ancient times, different cultures celebrated the New Year at different times of the year. For example, the ancient Egyptians celebrated it when the river Nile flooded. Today, most countries celebrate the New Year on the first of January according to the modern calendar.

There are many interesting traditions connected with this holiday. In many countries, people decorate their homes with lights and Christmas trees. Families usually get together to have a special dinner. At midnight, they listen to the clock striking, make a wish, and wish each other happiness and health. Some cities organize big firework displays. People believe that loud noises and bright lights scare away bad spirits and bring good luck for the coming year.`;

window.GAME_DATA.days[9].helperLine = 'Ответь на вопросы Спарка о Новом годе и отправь запись учителю!';
window.GAME_DATA.days[9].recordingTitle = 'Новогоднее интервью со Спарком';
window.GAME_DATA.days[9].recordingAssignment = `New Year interview with Spark 🎤

Imagine that Spark is interviewing you about New Year. Read each question and answer it aloud in two or three sentences. Pause between your answers. You do not need to make one continuous speech.

1. How do you usually celebrate New Year’s Eve?

2. Who do you like spending the holiday with? Why?

3. What is your favourite New Year food or drink?

4. What present would you like to give someone? Why?

5. What was your favourite moment during the holidays?

6. What would you like to do in the new year?

Use the voice recorder below to record your answers. You can read the questions silently before you answer.`;

window.GAME_DATA.days[5].giftMessage = `Happy New Year! 🎆

As your English tutor, I want to wish you the most wonderful and magical holidays! 🌟

May the New Year bring you joy, new discoveries, and exciting opportunities to use your English! 📚✨ For now, it’s time to relax, enjoy the winter magic, and recharge your batteries! 🔋⛄️

I am so proud of your progress and I believe in you! 💪❤️

Have a joyful, cozy, and unforgettable New Year! 🎅❄️

P.S. A little holiday surprise: today you are receiving a Christmas tree ornament as a gift! 🎁🎄✨ Let it remind you that you are a shining star, and wonderful things are waiting for you in the new year! 🌟`;
window.GAME_DATA.days[5].helperLine = 'Сегодня Спарк принёс тебе праздничное поздравление и подарок!';

window.GAME_DATA.days[1].title = 'Spark’s Holiday Grammar Rescue';
window.GAME_DATA.days[1].helperLine = 'Помоги Спарку найти и исправить ошибки в праздничных предложениях!';
window.GAME_DATA.days[1].tasks = [{
  "format": "words",
  "sentenceCorrections": true,
  "illustration": "day02-holiday-sort.png",
  "text": "В каждом предложении Спарк допустил одну грамматическую ошибку. Найди её и перепиши всё предложение правильно. Используй формы слов, которые уже есть в предложении; можно писать с сокращениями или без них. Точку в конце можно не ставить.",
  "sentences": [
    "By midnight, we will have decorate the house.",
    "I like decorate the Christmas tree with my family.",
    "My sister decorate the tree every December.",
    "This winter is cold than last winter.",
    "They love watch fireworks on New Year's Eve.",
    "By midnight, we will have been wait for two hours.",
    "We hate wait for the holiday to begin.",
    "I will visits my grandparents tomorrow.",
    "This is the most cold day of the holiday."
  ],
  "segments": [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    ""
  ],
  "answer": [
    "By midnight, we will have decorated the house.",
    "I like decorating the Christmas tree with my family.",
    "My sister decorates the tree every December.",
    "This winter is colder than last winter.",
    "They love watching fireworks on New Year's Eve.",
    "By midnight, we will have been waiting for two hours.",
    "We hate waiting for the holiday to begin.",
    "I will visit my grandparents tomorrow.",
    "This is the coldest day of the holiday."
  ],
  "answerAlternatives": {
    "0": [
      "By midnight, we'll have decorated the house."
    ],
    "1": [
      "I like to decorate the Christmas tree with my family."
    ],
    "4": [
      "They love to watch fireworks on New Year's Eve."
    ],
    "5": [
      "By midnight, we'll have been waiting for two hours."
    ],
    "6": [
      "We hate to wait for the holiday to begin."
    ],
    "7": [
      "I'll visit my grandparents tomorrow."
    ]
  },
  "hint": "Обрати внимание на форму после глаголов отношения, слова than и the, форму после will и have, а также окончание глагола с he, she или it.",
  "explanation": "1 will have decorated; 2 like decorating / to decorate; 3 decorates; 4 colder; 5 love watching / to watch; 6 will have been waiting; 7 hate waiting / to wait; 8 will visit; 9 the coldest."
}];
window.GAME_DATA.days[4].helperLine = 'Послушай песню и заполни пропущенные слова!';
window.GAME_DATA.days[4].tasks = [{
  format: 'words', audio: 'last-christmas-single.mp3',
  text: 'Послушайте первый куплет и начало припева песни «Last Christmas». Внимательно следите за текстом и впишите 8 пропущенных слов, которые вы услышите.',
  segments: [
    'Last Christmas I gave you my (1) ',
    '\nBut the very next day you gave it (2) ',
    '\nThis year to save me from (3) ',
    "\nI'll give it to someone (4) ",
    '\n\nOnce bitten and twice (5) ',
    '\nI keep my distance but you still catch my (6) ',
    '\nTell me, baby, do you (7) ',
    " me?\nWell, it's been a year, it doesn't (8) ",
    ' me.'
  ],
  answer: ['heart', 'away', 'tears', 'special', 'shy', 'eye', 'recognize', 'surprise'],
  answerAlternatives: {6: ['recognise']},
  hint: 'Послушай строки ещё раз и обрати внимание на рифмы и смысл фраз.',
  explanation: 'Пропущенные слова: 1 heart, 2 away, 3 tears, 4 special, 5 shy, 6 eye, 7 recognize, 8 surprise.'
}];

window.GAME_DATA.days[8].helperLine = 'Прочитай тексты о рождественских традициях и подбери к каждому вопрос!';
window.GAME_DATA.days[8].passage = `A. For people who live in the northern hemisphere, the thought of celebrating Christmas with great heat and bright sun seems strange and exotic. But in Australia, where the holiday falls in summer, it’s completely normal. Though most of the traditions of celebrating Christmas in Australia are the same as in European countries, there is still a little variation. On Christmas Day, most Australians have the holiday midday dinner outside. The dinner is often followed by some backyard cricket or a swim in the pool.

B. In Italy, children do not ask Santa Claus for presents. In their country an ugly, yet kind old witch named Befana performs Santa’s duties. The witch flies around the world on her broomstick and enters the houses down the chimney. She delivers toys, clothing and candy to well-behaved children and puts coal — or dark candy — in bad kids’ socks.

C. An ancient legend tells us about children from a poor family. Unfortunately, their parents could not afford any Christmas decorations and the kids were upset. However, on Christmas morning when the children woke up, they saw that spiders had spun webs of shiny silk around the tree’s branches. The sun turned each thread into silver and gold. Even nowadays in Europe people decorate their trees with spider webs to welcome good luck.

D. Different celebrations take place over Christmas in Scotland. One of the most important traditions is called First-Footing. Once midnight strikes, all eyes await the arrival of the year’s first visitor. The person who crosses the home’s threshold first is said to bring good fortune for the year ahead. Top of the lucky list: a male, dark-haired visitor. Women or blonde men are believed to be unlucky.

E. According to tradition, on Christmas Eve some Russian people don’t eat anything until the first star has appeared in the sky. In Russia, Christmas is celebrated on the 7th of January, not on the 25th of December like in most other countries. The different date of the holiday is because the Orthodox Church uses the old ‘Julian’ calendar for religious celebration days.

F. Like in most countries the locals of Venezuela, especially in their capital city, Caracas, go to church on Christmas Eve to celebrate the birth of Jesus. However, in Caracas, people of all ages don’t just walk to church, they usually roller skate to church. The streets of Caracas are closed to vehicles up to 8am on Christmas Day to make way for their citizens who use roller skates to travel to and from church.`;
window.GAME_DATA.days[8].tasks = [{
  format: 'match', passage: true,
  text: 'Вы проводите информационный поиск в ходе выполнения проектной работы. Определите, в каком из текстов A–F содержатся ответы на интересующие Вас вопросы 1–7. Один из вопросов останется без ответа.',
  left: ['Текст A', 'Текст B', 'Текст C', 'Текст D', 'Текст E', 'Текст F'],
  options: ['1. What is the most unusual way to get to church on Christmas night?', '2. Who can bring Christmas presents instead of Santa?', '3. Why is the first guest of the New Year so important?', '4. What creature helped to decorate a Christmas tree?', '5. What transport does Santa use in warm countries?', '6. How do people celebrate Christmas in hot climate?', '7. Why is Christmas celebrated on another date in this country?'],
  answer: [6, 2, 4, 3, 7, 1],
  hint: 'Найди в каждом тексте основную тему и сопоставь её с вопросом. Один вопрос останется без ответа.',
  explanation: 'A — 6: Рождество летом в Австралии; B — 2: подарки приносит Бефана; C — 4: ёлку украсили пауки; D — 3: первый гость приносит удачу; E — 7: причина другой даты Рождества; F — 1: в церковь едут на роликах. Вопрос 5 лишний.'
}];

window.GAME_DATA.days[10].title = 'A Brighter Holiday';
window.GAME_DATA.days[10].helperLine = 'Помоги Спарку сравнить праздничные впечатления и найти самые яркие моменты!';
window.GAME_DATA.days[10].tasks = [{
  "format": "words",
  "text": "Прочитай историю и преобразуй прилагательные в скобках, используя сравнительную или превосходную степень. Впиши только форму прилагательного: служебные слова уже есть в тексте.",
  "segments": [
    "Every December my family visits a Christmas market in a village near our town. The village is ",
    " (SMALL) than our town, but its market is always full of surprises. This year it is ",
    " (COLD) than last year, so we are wearing warm coats. The market is also ",
    " (CROWDED) than usual because a famous baker is selling gingerbread there.\n\nMy younger brother is ",
    " (TALL) than he was last winter, so he can see all the decorations now. He says the gingerbread is ",
    " (GOOD) than the sweets we bought last year.\n\nIn the middle of the square stands the ",
    " (BEAUTIFUL) Christmas tree in the village. It has the ",
    " (BRIGHT) lights of all the trees nearby. The market is open every day, but 31 December is its ",
    " (BUSY) day. At midnight we watch the fireworks: for me, this is the ",
    " (EXCITING) moment of the evening. Later, my brother gives me a handmade card. It is the ",
    " (GOOD) present I have received this year!"
  ],
  "answer": [
    "smaller",
    "colder",
    "more crowded",
    "taller",
    "better",
    "most beautiful",
    "brightest",
    "busiest",
    "most exciting",
    "best"
  ],
  "hint": "Когда сравниваются два предмета, ищи than. Когда речь идёт об одном из группы, обрати внимание на the или its и слова in, of all или this year. Вспомни формы good — better — best.",
  "explanation": "Сравнительная степень: smaller, colder, more crowded, taller, better. Превосходная степень: most beautiful, brightest, busiest, most exciting, best. Перед превосходной степенью в тексте уже стоит the или its."
}];

window.GAME_DATA.days[12].helperLine = 'Прочитай о рождественских традициях и проверь утверждения!';
window.GAME_DATA.days[12].passage = `Christmas Around the World

When I think about Christmas, I realize how differently people celebrate it around the world. I've always been fascinated by traditions, and over the years I've learned about some truly amazing customs. What I find most interesting is that even though the holiday is the same, the way people enjoy it can be completely different depending on where they live.

In the United Kingdom, where I spent one Christmas with a host family, the preparations start weeks in advance. Families gather around the fireplace, and children hang stockings hoping Father Christmas will fill them with small gifts. On Christmas Day, the whole family sits down for a traditional dinner of roast turkey, potatoes, and Christmas pudding. The house smells of cinnamon and oranges, and everyone wears those silly paper crowns from Christmas crackers. After dinner, we watched the King's speech on TV together.

In Japan, Christmas is quite a different story. It is not a public holiday, and most people still go to work. However, it is hugely popular, especially among young people. I was surprised to learn that millions of Japanese families eat KFC for their Christmas dinner. This strange tradition actually started in the 1970s because of a clever marketing campaign. People have to order their buckets months in advance! Christmas in Japan is also considered a romantic day, more like Valentine's Day, when couples walk through the beautiful illuminations and exchange gifts.

Down in Australia, Christmas falls in the middle of summer, which feels very unusual to me. Instead of a hot winter meal by the fire, many Australians head to the beach. They have barbecues, swim in the ocean, and sing carols outdoors in the warm evening air. I've even heard that Santa Claus arrives on a surfboard instead of a sleigh! The famous 'Carols by Candlelight' events bring thousands of people together in parks and on beaches.

In Mexico, the festive season is long and colorful. It includes 'Las Posadas', a nine-day festival that recreates Mary and Joseph's journey to Bethlehem. Every evening, children walk from house to house singing traditional songs. While they celebrate on December 25th, children traditionally receive their main presents on January 6th, which is Three Kings' Day. They leave their shoes out the night before, hoping to find them filled with toys in the morning.

In Finland, the holiday begins with a visit to a traditional sauna — something I would never have guessed! The official 'Christmas Peace' is declared in the city of Turku on Christmas Eve, and this tradition is over 500 years old. People in Finland also know that Santa Claus, or 'Joulupukki', lives in the northern part of the country, in a place called Korvatunturi. Many locals also visit cemeteries to light candles for deceased relatives, which creates a very peaceful and beautiful atmosphere.

Looking at all these traditions, I realize that Christmas is really about what matters most — being with the people you love, no matter how you celebrate.`;
window.GAME_DATA.days[12].tasks = [{
  format: 'match', passage: true,
  text: 'Прочитайте текст и для каждого утверждения выберите 1 — True (верно), 2 — False (неверно) или 3 — Not Stated (в тексте не сказано). Варианты могут повторяться.',
  left: ['1. In the UK, families gather around the fireplace and children hang stockings.', '2. In Japan, Christmas is an official public holiday.', '3. In Japan, people eat KFC for Christmas.', '4. Australians celebrate Christmas in winter.', '5. The narrator has heard that Santa Claus arrives on a surfboard in Australia.', '6. Las Posadas in Mexico is a one-day celebration.', '7. Mexican children receive their main presents on December 25th.', '8. All Finnish children believe in Santa Claus.', '9. The Christmas Peace tradition in Turku is over 500 years old.', '10. In Finland, people eat gingerbread cookies after visiting the sauna.'],
  options: ['1 — True', '2 — False', '3 — Not Stated'],
  answer: [1, 2, 1, 2, 1, 2, 2, 3, 1, 3],
  hint: 'Найди в тексте соответствующий фрагмент. Различай противоречие и отсутствие сведений.',
  explanation: '1 True: семьи собираются у камина, а дети развешивают чулки. 2 False: праздник не является выходным. 3 True: многие семьи едят KFC. 4 False: в Австралии лето. 5 True: рассказчик слышал о Санте на доске для сёрфинга. 6 False: фестиваль длится девять дней. 7 False: основные подарки получают 6 января. 8 Not Stated: о вере всех финских детей ничего не говорится. 9 True: традиции более 500 лет. 10 Not Stated: имбирное печенье не упомянуто.'
}];

window.GAME_DATA.days[3].title = 'Festive Traditions';
window.GAME_DATA.days[3].helperLine = 'Помоги Спарку найти названия праздничных традиций!';
window.GAME_DATA.days[3].tasks = [
  {
    "format": "match",
    "puzzle": true,
    "picturePuzzle": true,
    "text": "Посмотри на картинки и найди подходящие английские фразы. Перетащи фразу на картинку или нажми сначала на фразу, а затем на картинку. Нажми на заполненную картинку, чтобы изменить ответ.",
    "left": [
      "Картинка 1",
      "Картинка 2",
      "Картинка 3",
      "Картинка 4",
      "Картинка 5",
      "Картинка 6",
      "Картинка 7",
      "Картинка 8"
    ],
    "pictures": [
      "day04-festive-traditions.png",
      "day04-festive-traditions.png",
      "day04-festive-traditions.png",
      "day04-festive-traditions.png",
      "day04-festive-traditions.png",
      "day04-festive-traditions.png",
      "day04-festive-traditions.png",
      "day04-festive-traditions.png"
    ],
    "pictureDescriptions": [
      "украшают ёлку",
      "обмениваются подарками",
      "смотрят фейерверк",
      "ведут обратный отсчёт до Нового года",
      "вешают рождественские чулки",
      "поют рождественские песни",
      "пекут праздничное печенье",
      "записывают новогодние планы"
    ],
    "options": [
      "sing Christmas carols",
      "make New Year’s resolutions",
      "exchange presents",
      "bake festive cookies",
      "watch fireworks",
      "decorate the Christmas tree",
      "hang up Christmas stockings",
      "count down to the New Year"
    ],
    "answer": [
      6,
      3,
      5,
      8,
      7,
      1,
      4,
      2
    ],
    "hint": "Обрати внимание на предметы и действия на картинках: stockings — рождественские чулки, carols — рождественские песни, resolutions — планы и обещания на новый год.",
    "explanation": "Decorate the Christmas tree — украшать ёлку; exchange presents — обмениваться подарками; watch fireworks — смотреть фейерверк; count down to the New Year — вести обратный отсчёт до Нового года; hang up Christmas stockings — развешивать рождественские чулки; sing Christmas carols — петь рождественские песни; bake festive cookies — печь праздничное печенье; make New Year’s resolutions — составлять планы на Новый год."
  },
  {
    "format": "match",
    "puzzle": true,
    "meaningPuzzle": true,
    "text": "Match the words and phrases with their meanings. Соедини каждое выражение с его значением на английском: перетащи карточки друг на друга или нажми на них по очереди. Нажми на готовую пару, чтобы разъединить её.",
    "left": [
      "make New Year’s resolutions",
      "exchange presents",
      "watch fireworks",
      "count down to the New Year",
      "sing Christmas carols",
      "hang up Christmas stockings",
      "decorate the Christmas tree",
      "bake festive cookies"
    ],
    "options": [
      "put ornaments and lights on a Christmas tree",
      "give gifts to each other",
      "make small sweet treats in the oven for a celebration",
      "count the last seconds before the new year begins",
      "watch colourful lights in the night sky",
      "make plans or promises for the coming year",
      "sing traditional songs about Christmas",
      "put up special socks for Christmas gifts"
    ],
    "answer": [
      6,
      2,
      5,
      4,
      7,
      8,
      1,
      3
    ],
    "hint": "Ищи ключевые слова: gifts — подарки, songs — песни, seconds — секунды, promises — обещания.",
    "explanation": "Make resolutions — make plans or promises for the coming year; exchange presents — give gifts to each other; watch fireworks — watch colourful lights in the night sky; count down — count the last seconds before the new year begins; sing Christmas carols — sing traditional Christmas songs; hang up stockings — put up special socks for gifts; decorate the tree — put ornaments and lights on it; bake festive cookies — make sweet treats in the oven."
  }
];
