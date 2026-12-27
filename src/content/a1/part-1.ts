import type { Lesson } from "../types";
import { cards, choose, letters, line, pattern, pictures, tip, verb, words } from "./kit";

export const alphabet: Lesson = {
  id: "alphabet",
  title: "Letters and sounds",
  summary: "Say the alphabet, spell your name, and see the main sound patterns.",
  notes: [
    {
      title: "The 26 letters",
      body: ["French has the same letters as English, but different names for them. Touch each one. The six vowels are orange."],
      blocks: [
        letters(
          ["A", "A comme ami", "friend"], ["B", "B comme bonjour", "hello"], ["C", "C comme café", "coffee"],
          ["D", "D comme dimanche", "Sunday"], ["E", "E comme heure", "hour"], ["F", "F comme famille", "family"],
          ["G", "G comme gare", "station"], ["H", "H comme hôtel", "hotel"], ["I", "I comme image", "picture"],
          ["J", "J comme jardin", "garden"], ["K", "K comme kilo", "kilo"], ["L", "L comme lune", "moon"],
          ["M", "M comme maison", "house"], ["N", "N comme neige", "snow"], ["O", "O comme orange", "orange"],
          ["P", "P comme porte", "door"], ["Q", "Q comme quatre", "four"], ["R", "R comme rouge", "red"],
          ["S", "S comme sac", "bag"], ["T", "T comme table", "table"], ["U", "U comme usine", "factory"],
          ["V", "V comme ville", "town"], ["W", "W comme wagon", "train carriage"], ["X", "X comme xylophone", "xylophone"],
          ["Y", "Y comme yaourt", "yoghurt"], ["Z", "Z comme zéro", "zero"],
        ),
        tip("Two traps for English speakers: G sounds like “zhay” and J sounds like “zhee”."),
      ],
    },
    {
      title: "Spell your name",
      body: ["People will ask how your name is written. Learn the question and the start of the answer."],
      blocks: [
        pattern([["Ça s’écrit", "it is written"], ["A, S, H, A", "your letters", "b"]], ["Comment ça s’écrit ?", "How is it spelled?"], ["Ça s’écrit A, S, H, A.", "It’s spelled A, S, H, A."]),
      ],
      words: words(["Quel est ton prénom ?", "What is your first name?"], ["Quel est ton nom ?", "What is your surname?"]),
    },
    {
      title: "Letters that change their sound",
      body: ["Look at the letter that comes next. It tells you which sound to make."],
      blocks: [
        choose("What comes after c?", ["e or i: s sound", "mer[c]i", "thank you", "b"], ["a, o or u: k sound", "le [c]afé", "the coffee", "a"], ["written ç: always s", "le gar[ç]on", "the boy", "c"]),
        choose("How many s, between vowels?", ["one s: z sound", "la mai[s]on", "the house", "b"], ["two s: s sound", "le poi[ss]on", "the fish", "a"]),
        tip("One s matters. *le poisson* is fish. *le poison* is poison!"),
      ],
    },
    {
      title: "Groups that make one sound",
      body: ["Read these letters together, never one by one."],
      blocks: [
        cards(
          ["sounds like “wa”", "m[oi]", "me"], ["sounds like “oo”", "r[ou]ge", "red"], ["sounds like “o”", "l’[eau]", "the water"],
          ["sounds like “sh”", "le [ch]at", "the cat"], ["sounds like “ny”, ञ", "ga[gn]er", "to win"], ["sounds like “ee-y”", "la f[ille]", "the girl"],
          ["through the nose", "le p[ain]", "the bread"], ["through the nose", "b[on]", "good"], ["through the nose", "l’enf[an]t", "the child"],
        ),
        tip("Nepali has sounds through the nose too. Think of the ँ in हाँ."),
      ],
    },
    {
      title: "Silent endings",
      body: ["The last consonant is often silent. Add an e and it wakes up."],
      blocks: [cards(["t is silent", "peti[t]", "small", "m"], ["t is heard", "peti[te]", "small", "f"], ["d is silent", "gran[d]", "tall", "m"], ["d is heard", "gran[de]", "tall", "f"])],
    },
  ],
  exercises: [
    { id: "c-sound", type: "choice", prompt: "In which word does c sound like s?", options: ["café", "merci", "sac"], answer: "merci", why: "Before e or i, c sounds like s." },
    { id: "fish", type: "choice", prompt: "Which one can you eat safely?", options: ["le poison", "le poisson"], answer: "le poisson", why: "Two s make an s sound: poisson is fish." },
    { id: "letters", type: "match", prompt: "Match each group to its sound.", pairs: [["oi", "wa"], ["ou", "oo"], ["eau", "o"], ["ch", "sh"]], why: "Read the group as one sound." },
    { id: "spell", type: "order", prompt: "Ask how a name is spelled.", tiles: ["s’écrit ?", "Comment", "ça", "est"], answer: ["Comment", "ça", "s’écrit ?"], why: "Comment means how." },
    { id: "hear-letter", type: "listen", prompt: "Which letter do you hear?", audio: "G comme gare", options: ["J comme jardin", "G comme gare", "B comme bonjour"], why: "G is “zhay” and J is “zhee”." },
  ],
};

export const greetings: Lesson = {
  id: "greetings",
  title: "Greetings and first questions",
  summary: "Say hello and goodbye, be polite, and ask simple questions.",
  notes: [
    {
      title: "Hello and goodbye",
      body: ["The time of day chooses the greeting. *Bonjour* is right for almost everyone."],
      blocks: [
        line(["Bonjour !", "all day"], ["Bonsoir !", "from evening"], ["Bonne nuit !", "at bedtime"]),
        choose("Who are you talking to?", ["a friend: hello and bye", "Salut !", "Hi! Bye!", "b"], ["someone you don’t know", "Bonjour, monsieur.", "Good morning, sir.", "c"], ["when you leave", "Bonne journée !", "Have a good day!", "c"]),
      ],
      words: words(["À demain !", "See you tomorrow!"], ["À bientôt !", "See you soon!"], ["À plus tard !", "See you later!"]),
    },
    {
      title: "Tu or vous",
      body: ["You already make this choice in Nepali. Use *tu* like तिमी and *vous* like तपाईं."],
      blocks: [
        choose("Which “you”?", ["friend, family, child: tu", "Comment vas-[tu] ?", "How are you?", "b"], ["adult you don’t know, or a group: vous", "Comment allez-[vous] ?", "How are you?", "c"]),
        cards(["tu", "Où habites-[tu] ?", "Where do you live?", "b"], ["vous", "Où habitez-[vous] ?", "Where do you live?", "c"], ["tu", "Quel âge as-[tu] ?", "How old are you?", "b"], ["vous", "Quel âge avez-[vous] ?", "How old are you?", "c"]),
        tip("Not sure? Say vous. It is never rude."),
      ],
    },
    {
      title: "Polite words",
      body: ["These small words are worth learning first."],
      words: words(["S’il te plaît.", "Please. (to a friend)"], ["S’il vous plaît.", "Please. (polite)"], ["De rien.", "You’re welcome."], ["Excusez-moi.", "Excuse me."], ["Pas de problème.", "No problem."], ["Félicitations !", "Congratulations!"], ["Bon courage !", "Good luck, you can do it!"]),
    },
    {
      title: "How are you?",
      body: ["*Ça va ?* is the question and *Ça va.* is the answer. Only the voice changes."],
      blocks: [line(["Ça ne va pas.", "not well"], ["Comme ci, comme ça.", "so-so"], ["Ça va bien.", "well"], ["Ça va très bien !", "very well"])],
    },
  ],
  exercises: [
    { id: "evening", type: "choice", prompt: "It’s 8 pm. You meet your neighbour.", options: ["Bonne nuit !", "Bonsoir !", "Bonne journée !"], answer: "Bonsoir !", why: "Bonsoir greets. Bonne nuit is only for bedtime." },
    { id: "polite-you", type: "gap", prompt: "Ask an older man how he is.", before: "Comment allez-", after: " ?", accept: ["vous"], why: "Vous is the polite you, like तपाईं." },
    { id: "match-bye", type: "match", prompt: "Match the meanings.", pairs: [["À demain !", "See you tomorrow!"], ["À bientôt !", "See you soon!"], ["De rien.", "You’re welcome."], ["Excusez-moi.", "Excuse me."]], why: "À + a time means “see you” at that time." },
    { id: "ask-live", type: "order", prompt: "Ask a friend: “Where do you live?”", tiles: ["tu ?", "Où", "habites-", "vous ?"], answer: ["Où", "habites-", "tu ?"], why: "A friend is tu." },
    { id: "hear-you", type: "listen", prompt: "What do you hear?", audio: "Où habitez-vous ?", options: ["Où habites-tu ?", "Où habitez-vous ?", "Comment allez-vous ?"], why: "Vous goes with the ending -ez." },
  ],
};

export const bigNumbers: Lesson = {
  id: "number-patterns",
  title: "Number patterns",
  summary: "Build any number from blocks, and say first, second, third.",
  notes: [
    {
      title: "21 to 69: ten and one",
      body: ["Say the ten, then the unit. With 1, add *et*."],
      blocks: [
        pattern([["vingt", "20", "a"], ["deux", "2", "b"]], ["vingt-deux", "22"], ["quarante-cinq", "45"], ["soixante-huit", "68"]),
        pattern([["vingt", "20", "a"], ["et", "and"], ["un", "1", "b"]], ["vingt et un", "21"], ["trente et un", "31"], ["cinquante et un", "51"]),
      ],
    },
    {
      title: "70, 80 and 90: do the sum",
      body: ["French has no single word for these. You add and multiply."],
      blocks: [
        cards(["60 + 10 = 70", "soixante-dix", "70", "a"], ["60 + 15 = 75", "soixante-quinze", "75", "a"], ["4 × 20 = 80", "quatre-vingts", "80", "c"], ["4 × 20 + 3 = 83", "quatre-vingt-trois", "83", "c"], ["4 × 20 + 10 = 90", "quatre-vingt-dix", "90", "b"], ["4 × 20 + 19 = 99", "quatre-vingt-dix-neuf", "99", "b"]),
        tip("Quatre-vingts has an s only when it stops at exactly 80."),
      ],
    },
    {
      title: "Hundreds and thousands",
      body: ["Read from left to right, one block at a time."],
      blocks: [
        pattern([["mille", "1000", "c"], ["deux cent", "200", "a"], ["trente", "30", "b"]], ["mille deux cent trente", "1230"], ["cent vingt-trois", "123"], ["deux cents", "200"], ["deux mille vingt-six", "2026"]),
        tip("Mille never takes an s. Cent takes one only at the end: *deux cents*, but *deux cent dix*."),
      ],
    },
    {
      title: "First, second, third",
      body: ["Take the number and add -ième. Only “first” is different."],
      blocks: [
        pattern([["deux", "the number"], ["ième", "-th", "b"]], ["deux[ième]", "second"], ["trois[ième]", "third"], ["dix[ième]", "tenth"]),
        cards(["special: first", "le premi[er]", "the first", "m"], ["special: first", "la premi[ère]", "the first", "f"], ["drop the e", "quatr[ième]", "fourth"], ["add a u", "cinq[uième]", "fifth"], ["f becomes v", "neu[vième]", "ninth"]),
      ],
    },
    {
      title: "About how many?",
      body: ["Add -aine to a round number to say “about”."],
      words: words(["une dizaine", "about ten"], ["une douzaine d’œufs", "a dozen eggs"], ["une vingtaine", "about twenty"], ["une centaine", "about a hundred"]),
    },
  ],
  exercises: [
    { id: "sum-75", type: "choice", prompt: "60 + 15. Which number is it?", options: ["soixante-cinq", "soixante-quinze", "quatre-vingt-quinze"], answer: "soixante-quinze", why: "75 is sixty plus fifteen." },
    { id: "eighty-one", type: "gap", prompt: "Write 81.", before: "quatre-", after: "-un", accept: ["vingt"], why: "The s of quatre-vingts goes when another number follows." },
    { id: "ordinals", type: "match", prompt: "Match the order.", pairs: [["premier", "first"], ["troisième", "third"], ["cinquième", "fifth"], ["neuvième", "ninth"]], why: "Number + ième, except premier." },
    { id: "price", type: "order", prompt: "Build 1230.", tiles: ["trente", "mille", "cent", "deux", "vingt"], answer: ["mille", "deux", "cent", "trente"], why: "Biggest block first." },
    { id: "hear-99", type: "listen", prompt: "Which number do you hear?", audio: "quatre-vingt-dix-neuf", options: ["quatre-vingt-dix-neuf", "soixante-dix-neuf", "quatre-vingt-neuf"], why: "80 + 19 = 99." },
  ],
};

export const calendar: Lesson = {
  id: "calendar-weather",
  title: "Days, weather and feelings",
  summary: "Say the day, the date, the weather and how you feel.",
  notes: [
    {
      title: "The week",
      body: ["Six of the seven days end in -di. Days have no capital letter."],
      blocks: [
        line(["lun[di]", "Mon"], ["mar[di]", "Tue"], ["mercre[di]", "Wed"], ["jeu[di]", "Thu"], ["vendre[di]", "Fri"], ["same[di]", "Sat", "c"], ["[di]manche", "Sun", "c"]),
        line(["hier", "yesterday", "a"], ["aujourd’hui", "today", "b"], ["demain", "tomorrow", "c"], ["après-demain", "the day after", "c"]),
        cards(["one day", "lundi", "this Monday", "a"], ["every week", "[le] lundi", "on Mondays", "b"], ["before", "lundi [dernier]", "last Monday", "c"], ["after", "lundi [prochain]", "next Monday", "b"]),
      ],
    },
    {
      title: "Months and seasons",
      body: ["Most months look like English. Listen, because they sound different."],
      blocks: [
        cards(["December to February", "l’hiver", "winter", "a"], ["March to May", "le printemps", "spring", "b"], ["June to August", "l’été", "summer", "c"], ["September to November", "l’automne", "autumn", "b"]),
      ],
      words: words(["janvier, février, mars", "January, February, March"], ["avril, mai, juin", "April, May, June"], ["juillet, août, septembre", "July, August, September"], ["octobre, novembre, décembre", "October, November, December"]),
    },
    {
      title: "The date",
      body: ["The day comes first, then the month. There is no “of”."],
      blocks: [pattern([["le", "the"], ["neuf", "day", "a"], ["janvier", "month", "b"], ["2027", "year", "c"]], ["le neuf janvier deux mille vingt-sept", "9 January 2027"], ["le premier avril", "1 April"])],
    },
    {
      title: "The weather",
      body: ["Start with *il fait* for how it feels. Rain and snow have their own verbs."],
      blocks: [
        pictures([{ draw: "sun" }, "Il fait beau.", "It’s nice."], [{ draw: "hot" }, "Il fait chaud.", "It’s hot."], [{ draw: "cold" }, "Il fait froid.", "It’s cold."], [{ draw: "rain" }, "Il pleut.", "It’s raining."], [{ draw: "snow" }, "Il neige.", "It’s snowing."], [{ draw: "wind" }, "Il y a du vent.", "It’s windy."]),
      ],
      words: words(["Quel temps fait-il ?", "What’s the weather like?"]),
    },
    {
      title: "How you feel",
      body: ["Use *je suis* and a feeling. A woman often adds an e."],
      blocks: [
        pictures([{ draw: "happy" }, "Je suis content.", "I’m happy. (man)"], [{ draw: "happy" }, "Je suis content[e].", "I’m happy. (woman)"], [{ draw: "sad" }, "Je suis triste.", "I’m sad."], [{ draw: "angry" }, "Je suis fâché.", "I’m angry."], [{ draw: "tired" }, "Je suis fatigué.", "I’m tired."], [{ draw: "ill" }, "Je suis malade.", "I’m ill."]),
      ],
    },
  ],
  exercises: [
    { id: "next-day", type: "gap", prompt: "The day after mercredi", before: "Aujourd’hui, c’est ", after: ".", accept: ["jeudi"], why: "Mercredi, then jeudi." },
    { id: "mondays", type: "choice", prompt: "“On Mondays, I work.”", options: ["Lundi, je travaille.", "Le lundi, je travaille.", "Lundi prochain, je travaille."], answer: "Le lundi, je travaille.", why: "Le + day means every week." },
    { id: "weather", type: "match", prompt: "Match the weather.", pairs: [["Il pleut.", "It’s raining."], ["Il neige.", "It’s snowing."], ["Il fait froid.", "It’s cold."], ["Il fait beau.", "It’s nice."]], why: "Rain and snow have their own verbs." },
    { id: "date", type: "order", prompt: "Say 1 April.", tiles: ["avril", "le", "un", "premier"], answer: ["le", "premier", "avril"], why: "The first day of the month is premier, not un." },
    { id: "hear-weather", type: "listen", prompt: "What do you hear?", audio: "Il fait chaud.", options: ["Il fait froid.", "Il fait beau.", "Il fait chaud."], why: "Chaud is hot. The d is silent." },
  ],
};

export const articles: Lesson = {
  id: "articles",
  title: "The, a and some",
  summary: "Choose le, un or du, and see when they change.",
  notes: [
    {
      title: "Every noun has a gender",
      body: ["In French, things are masculine or feminine too, not only people. Learn each noun with its small word: *un livre*, *une table*."],
      blocks: [
        cards(["often feminine: -tion", "une ques[tion]", "a question", "f"], ["often feminine: -e", "une chais[e]", "a chair", "f"], ["often masculine: -age", "un vill[age]", "a village", "m"], ["often masculine: -eau", "un bur[eau]", "a desk", "m"]),
        tip("An ending is a clue, not a rule. *une plage* (a beach) is feminine."),
      ],
    },
    {
      title: "The: le, la, l’, les",
      body: ["Use these for a thing you both know, and for things in general."],
      blocks: [
        choose("Which “the”?", ["masculine", "[le] livre", "the book", "m"], ["feminine", "[la] maison", "the house", "f"], ["before a vowel sound", "[l’]hôtel", "the hotel"], ["more than one", "[les] livres", "the books", "p"]),
        tip("French keeps “the” where English drops it: *J’aime le thé.* means “I like tea”."),
      ],
    },
    {
      title: "A and some: un, une, des",
      body: ["Use these the first time you mention a thing."],
      blocks: [cards(["masculine", "[un] stylo", "a pen", "m"], ["feminine", "[une] clé", "a key", "f"], ["more than one", "[des] stylos", "some pens", "p"])],
    },
    {
      title: "Some food: du, de la, de l’, des",
      body: ["For food and drink you don’t count, French always says “some”."],
      blocks: [choose("Some what?", ["masculine", "[du] riz", "some rice", "m"], ["feminine", "[de la] viande", "some meat", "f"], ["before a vowel sound", "[de l’]eau", "some water"], ["more than one", "[des] pommes", "some apples", "p"])],
    },
    {
      title: "When they all become de",
      body: ["After *pas* and after an amount, un, une, du, de la and des all shrink to *de*. Le, la and les never change."],
      blocks: [
        cards(["yes", "Je veux [du] sucre.", "I want some sugar.", "b"], ["no", "Je ne veux pas [de] sucre.", "I don’t want any sugar.", "n"], ["amount", "un kilo [de] pommes", "a kilo of apples", "c"], ["amount", "beaucoup [de] riz", "a lot of rice", "c"]),
        cards(["yes", "J’aime [le] café.", "I like coffee.", "b"], ["no: no change", "Je n’aime pas [le] café.", "I don’t like coffee.", "n"]),
      ],
    },
  ],
  exercises: [
    { id: "the-house", type: "choice", prompt: "“The house”", options: ["le maison", "la maison", "l’maison"], answer: "la maison", why: "Maison is feminine." },
    { id: "some-water", type: "gap", prompt: "“I’d like some water.”", before: "Je voudrais ", after: "eau.", accept: ["de l’"], why: "Before a vowel, use de l’." },
    { id: "no-sugar", type: "choice", prompt: "“I don’t want any sugar.”", options: ["Je ne veux pas du sucre.", "Je ne veux pas de sucre.", "Je ne veux pas le sucre."], answer: "Je ne veux pas de sucre.", why: "After pas, du becomes de." },
    { id: "like-tea", type: "choice", prompt: "“I like tea.”", options: ["J’aime du thé.", "J’aime thé.", "J’aime le thé."], answer: "J’aime le thé.", why: "For likes, use le, la or les." },
    { id: "kilo", type: "order", prompt: "Ask for a kilo of apples.", tiles: ["pommes", "un", "de", "kilo", "des"], answer: ["un", "kilo", "de", "pommes"], why: "After an amount, use de." },
    { id: "hear-article", type: "listen", prompt: "What do you hear?", audio: "les livres", options: ["le livre", "les livres", "des livres"], why: "The s of livres is silent. Les tells you there are many." },
  ],
};

export const beHave: Lesson = {
  id: "be-and-have",
  title: "To be and to have",
  summary: "The two verbs you need most, plus this is, there is and not.",
  notes: [
    {
      title: "Who does it?",
      body: ["Nepali can drop the person: भात खान्छु. French can’t. Always say *je*, *tu*, *il*…"],
      blocks: [
        cards(["I", "je", "म"], ["you, friend", "tu", "तिमी"], ["he, or a masculine thing", "il", "ऊ", "m"], ["she, or a feminine thing", "elle", "उनी", "f"], ["we, in speech", "on", "हामी"], ["we", "nous", "हामी"], ["you, polite or many", "vous", "तपाईं"], ["they, men or mixed", "ils", "उनीहरू", "m"], ["they, only women", "elles", "उनीहरू", "f"]),
      ],
    },
    {
      title: "Être: to be",
      body: ["Use it to say who, what or how someone is."],
      blocks: [verb("to be", "je [suis]", "tu [es]", "il [est]", "nous [sommes]", "vous [êtes]", "ils [sont]")],
    },
    {
      title: "Avoir: to have",
      body: ["Use it for things you own, and for your age."],
      blocks: [
        verb("to have", "j’[ai]", "tu [as]", "il [a]", "nous [avons]", "vous [avez]", "ils [ont]"),
        cards(["avoir for age", "J’[ai] vingt ans.", "I am twenty.", "v"], ["être for who you are", "Je [suis] étudiant.", "I am a student.", "v"]),
        tip("Listen for the join: *ils ont* has a z sound (they have), *ils sont* has an s sound (they are)."),
      ],
    },
    {
      title: "This is, these are, there is",
      body: ["Three short starters let you describe almost any room."],
      blocks: [
        choose("What do you want to say?", ["one thing", "[C’est] un livre.", "This is a book.", "a"], ["many things", "[Ce sont] des livres.", "These are books.", "c"], ["it exists", "[Il y a] un livre.", "There is a book.", "b"]),
        choose("What are you asking about?", ["a thing", "Qu’est-ce que c’est ?", "What is this?", "a"], ["a person", "Qui est-ce ?", "Who is this?", "b"]),
      ],
      words: words(["un cahier", "a notebook"], ["un ordinateur", "a computer"], ["une chaise", "a chair"], ["une règle", "a ruler"], ["des crayons", "some pencils"]),
    },
    {
      title: "Say no",
      body: ["Put *ne* before the verb and *pas* after it, like two slices of bread."],
      blocks: [pattern([["Je", "who"], ["ne", "not", "n"], ["suis", "verb", "v"], ["pas", "not", "n"], ["fatigué", "the rest"]], ["Je [ne] suis [pas] fatigué.", "I’m not tired."], ["Ce [n’]est [pas] un livre.", "This isn’t a book."], ["Je [n’]ai [pas] de sœur.", "I don’t have a sister."])],
    },
  ],
  exercises: [
    { id: "we-are", type: "gap", prompt: "“We are students.”", before: "Nous ", after: " étudiants.", accept: ["sommes"], why: "Nous sommes: we are." },
    { id: "age", type: "choice", prompt: "“I am twenty.”", options: ["Je suis vingt ans.", "J’ai vingt ans.", "Je suis vingt."], answer: "J’ai vingt ans.", why: "French has years: use avoir." },
    { id: "these-are", type: "choice", prompt: "“These are chairs.”", options: ["C’est des chaises.", "Il y a des chaises.", "Ce sont des chaises."], answer: "Ce sont des chaises.", why: "More than one: ce sont." },
    { id: "not-tired", type: "order", prompt: "Say: “I’m not tired.”", tiles: ["suis", "pas", "Je", "fatigué.", "ne", "ai"], answer: ["Je", "ne", "suis", "pas", "fatigué."], why: "Ne and pas go around the verb." },
    { id: "hear-ont", type: "listen", prompt: "Which one do you hear?", audio: "ils ont", options: ["ils ont", "ils sont", "il est"], why: "A z sound means they have." },
  ],
};

export const adjectives: Lesson = {
  id: "adjectives",
  title: "Describing words",
  summary: "Make a describing word match its noun, and put it in the right place.",
  notes: [
    {
      title: "Four forms",
      body: ["A describing word matches its noun. Start with the masculine, then add letters."],
      blocks: [
        cards(["masculine", "un petit sac", "a small bag", "m"], ["feminine: + e", "une petit[e] table", "a small table", "f"], ["masculine, many: + s", "de petit[s] sacs", "small bags", "p"], ["feminine, many: + es", "de petit[es] tables", "small tables", "p"]),
        tip("Nepali does this with people: राम्रो केटो, राम्री केटी. French does it with everything."),
      ],
    },
    {
      title: "Patterns for the feminine",
      body: ["Many words change more than one letter. They change in families."],
      blocks: [
        cards(["-eux becomes -euse", "heur[eux], heur[euse]", "happy", "f"], ["-f becomes -ve", "neu[f], neu[ve]", "new", "f"], ["-er becomes -ère", "lég[er], lég[ère]", "light", "f"], ["double the letter", "genti[l], genti[lle]", "kind", "f"], ["already ends in e", "calme, calme", "calm", "f"]),
      ],
      words: words(["beau, belle", "beautiful"], ["nouveau, nouvelle", "new"], ["vieux, vieille", "old"], ["blanc, blanche", "white"], ["long, longue", "long"]),
    },
    {
      title: "Before or after?",
      body: ["Most describing words come after the noun. A few short, common ones come before. Remember BAGS: beauty, age, goodness, size."],
      blocks: [
        pattern([["un", "a", "m"], ["petit", "BAGS", "c"], ["sac", "noun", "m"], ["noir", "the others", "b"]], ["un petit sac noir", "a small black bag"], ["une belle maison blanche", "a beautiful white house"]),
        cards(["beauty", "une [jolie] ville", "a pretty town", "c"], ["age", "un [jeune] homme", "a young man", "c"], ["goodness", "un [bon] repas", "a good meal", "c"], ["size", "une [grande] fenêtre", "a big window", "c"], ["colour goes after", "un sac [bleu]", "a blue bag", "b"], ["country goes after", "un étudiant [népalais]", "a Nepali student", "b"]),
      ],
    },
    {
      title: "Special forms before a vowel",
      body: ["Three words change so that the sounds join easily."],
      words: words(["un bel arbre", "a beautiful tree"], ["un nouvel hôtel", "a new hotel"], ["un vieil ami", "an old friend"]),
    },
    {
      title: "The place can change the meaning",
      body: ["Before the noun, the meaning is a feeling. After it, the meaning is a fact."],
      blocks: [cards(["before", "mon [cher] ami", "my dear friend", "c"], ["after", "un hôtel [cher]", "an expensive hotel", "b"], ["before", "ma [propre] chambre", "my own room", "c"], ["after", "une chambre [propre]", "a clean room", "b"])],
    },
  ],
  exercises: [
    { id: "fem-happy", type: "gap", prompt: "“She is happy.” (heureux)", before: "Elle est ", after: ".", accept: ["heureuse"], why: "-eux becomes -euse." },
    { id: "blue-bag", type: "choice", prompt: "“A blue bag”", options: ["un bleu sac", "un sac bleu", "un sac bleue"], answer: "un sac bleu", why: "Colours go after the noun." },
    { id: "build", type: "order", prompt: "Say: “a small black bag”.", tiles: ["noir", "sac", "un", "petit", "noire"], answer: ["un", "petit", "sac", "noir"], why: "Size goes before, colour goes after." },
    { id: "hotel", type: "choice", prompt: "“A new hotel”", options: ["un nouveau hôtel", "un nouvelle hôtel", "un nouvel hôtel"], answer: "un nouvel hôtel", why: "Before a vowel sound, nouveau becomes nouvel." },
    { id: "meaning", type: "match", prompt: "Match the meanings.", pairs: [["mon cher ami", "my dear friend"], ["un hôtel cher", "an expensive hotel"], ["ma propre chambre", "my own room"], ["une chambre propre", "a clean room"]], why: "The place changes the meaning." },
    { id: "hear-adj", type: "listen", prompt: "What do you hear?", audio: "une belle maison blanche", options: ["un petit sac noir", "une belle maison blanche", "une jolie ville"], why: "Belle comes before, blanche comes after." },
  ],
};

export const familyColours: Lesson = {
  id: "family-colours",
  title: "People, family and colours",
  summary: "Join your ideas, describe your family and name the colours.",
  notes: [
    {
      title: "Join your ideas",
      body: ["Small joining words turn short sentences into real speech."],
      blocks: [
        cards(["and", "du riz [et] du dal", "rice and dal", "b"], ["but", "petit [mais] fort", "small but strong", "n"], ["or", "du thé [ou] du café ?", "tea or coffee?", "c"], ["so", "Il pleut, [donc] je reste ici.", "It’s raining, so I’m staying here.", "a"], ["because", "J’apprends [car] j’aime ça.", "I learn because I like it.", "b"], ["with", "[avec] mes amis", "with my friends", "b"]),
      ],
    },
    {
      title: "The family in pairs",
      body: ["Learn family words as pairs, one blue and one red."],
      blocks: [
        cards(["grandfather", "le grand-père", "हजुरबुबा", "m"], ["grandmother", "la grand-mère", "हजुरआमा", "f"], ["father", "le père", "बुबा", "m"], ["mother", "la mère", "आमा", "f"], ["son", "le fils", "छोरा", "m"], ["daughter", "la fille", "छोरी", "f"], ["older brother", "le frère aîné", "दाइ", "m"], ["older sister", "la sœur aînée", "दिदी", "f"], ["younger brother", "le frère cadet", "भाइ", "m"], ["younger sister", "la sœur cadette", "बहिनी", "f"], ["husband", "le mari", "श्रीमान", "m"], ["wife", "la femme", "श्रीमती", "f"]),
        tip("French has one word, *oncle*, for काका, मामा and फुपाजु, and one word, *tante*, for all the aunts."),
      ],
    },
    {
      title: "The colours",
      body: ["Touch a colour to hear it."],
      blocks: [
        pictures([{ colour: "#d62839" }, "rouge", "red"], [{ colour: "#2f6fde" }, "bleu", "blue"], [{ colour: "#f7cf2e" }, "jaune", "yellow"], [{ colour: "#2f9e55" }, "vert", "green"], [{ colour: "#f28c28" }, "orange", "orange"], [{ colour: "#f39ab8" }, "rose", "pink"], [{ colour: "#7b3fb5" }, "violet", "purple"], [{ colour: "#7a4a2b" }, "marron", "brown"], [{ colour: "#111111" }, "noir", "black"], [{ colour: "#ffffff" }, "blanc", "white"], [{ colour: "#8b929b" }, "gris", "grey"]),
      ],
    },
    {
      title: "Colours match too",
      body: ["A colour comes after the noun and takes its ending."],
      blocks: [
        cards(["masculine", "un sac vert", "a green bag", "m"], ["feminine", "une porte vert[e]", "a green door", "f"], ["many", "des sacs vert[s]", "green bags", "p"], ["never change", "des chaussures [marron]", "brown shoes", "n"]),
        pattern([["bleu", "colour", "a"], ["clair", "light", "c"]], ["bleu clair", "light blue"], ["vert foncé", "dark green"]),
        tip("Orange and marron never change, because they are names of things: an orange and a chestnut."),
      ],
    },
    {
      title: "Hair and eyes",
      body: ["Use *avoir*: in French you “have” your looks."],
      blocks: [pattern([["Elle", "who", "f"], ["a", "has", "v"], ["les cheveux", "hair", "p"], ["noirs", "colour", "p"]], ["Elle a les cheveux noirs.", "She has black hair."], ["Il a les yeux marron.", "He has brown eyes."], ["Il a une barbe.", "He has a beard."])],
    },
  ],
  exercises: [
    { id: "join", type: "gap", prompt: "“It’s raining, so I’m staying here.”", before: "Il pleut, ", after: " je reste ici.", accept: ["donc"], why: "Donc means so." },
    { id: "family-pairs", type: "match", prompt: "Match the family.", pairs: [["le fils", "son"], ["la fille", "daughter"], ["le mari", "husband"], ["la femme", "wife"]], why: "Fils is said “feess”." },
    { id: "green-door", type: "choice", prompt: "“A green door”", options: ["une porte vert", "une verte porte", "une porte verte"], answer: "une porte verte", why: "Porte is feminine, and colours go after." },
    { id: "brown-shoes", type: "choice", prompt: "“Brown shoes”", options: ["des chaussures marron", "des chaussures marronnes", "des marron chaussures"], answer: "des chaussures marron", why: "Marron never changes." },
    { id: "hair", type: "order", prompt: "Say: “She has black hair.”", tiles: ["cheveux", "Elle", "les", "noirs.", "a", "est"], answer: ["Elle", "a", "les", "cheveux", "noirs."], why: "Use avoir for hair and eyes." },
    { id: "hear-family", type: "listen", prompt: "Who do you hear?", audio: "la sœur aînée", options: ["la sœur cadette", "le frère aîné", "la sœur aînée"], why: "Aînée is older, cadette is younger." },
  ],
};

