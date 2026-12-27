import type { Lesson } from "../types";
import { cards, choose, line, pattern, pictures, tip, verb, words } from "./kit";

export const pointing: Lesson = {
  id: "my-this-which",
  title: "My, this and which",
  summary: "Say whose it is, point to it, and ask which one.",
  notes: [
    {
      title: "One idea for all three",
      body: ["These small words stand before a noun and copy its gender and number. Look at the thing, not at the owner."],
      blocks: [
        cards(["masculine", "[mon] sac, [ce] sac, [quel] sac ?", "my, this, which bag", "m"], ["feminine", "[ma] clé, [cette] clé, [quelle] clé ?", "my, this, which key", "f"], ["many", "[mes] clés, [ces] clés, [quelles] clés ?", "my, these, which keys", "p"]),
      ],
    },
    {
      title: "Whose is it?",
      body: ["Change the first letter to change the owner: *mon*, *ton*, *son*."],
      blocks: [
        cards(["my", "mon père, ma mère, mes parents", "my father, mother, parents", "a"], ["your (तिम्रो)", "ton père, ta mère, tes parents", "your father, mother, parents", "b"], ["his or her", "son père, sa mère, ses parents", "his or her father, mother, parents", "c"], ["our", "notre maison, nos amis", "our house, our friends", "a"], ["your (तपाईंको)", "votre maison, vos amis", "your house, your friends", "b"], ["their", "leur maison, leurs amis", "their house, their friends", "c"]),
        tip("*son livre* can be his book or her book. The word follows the book, not the person."),
      ],
    },
    {
      title: "Before a vowel sound",
      body: ["Two vowels together are hard to say, so French borrows a form that ends in a consonant."],
      blocks: [
        cards(["not ma", "[mon] école", "my school", "f"], ["not ta", "[ton] idée", "your idea", "f"], ["not sa", "[son] amie", "his or her friend", "f"], ["not ce", "[cet] hôtel", "this hotel", "m"]),
      ],
    },
    {
      title: "Ask which one",
      body: ["All four forms of *quel* sound the same. Only the spelling changes."],
      blocks: [cards(["masculine", "[Quel] sport aimes-tu ?", "Which sport do you like?", "m"], ["feminine", "[Quelle] est votre adresse ?", "What is your address?", "f"], ["many, masculine", "[Quels] livres lis-tu ?", "Which books do you read?", "p"], ["many, feminine", "[Quelles] langues parles-tu ?", "Which languages do you speak?", "p"])],
    },
  ],
  exercises: [
    { id: "my-school", type: "choice", prompt: "“My school”", options: ["ma école", "mon école", "mes école"], answer: "mon école", why: "École starts with a vowel, so ma becomes mon." },
    { id: "her-book", type: "choice", prompt: "“Her book” (le livre)", options: ["sa livre", "son livre", "ses livre"], answer: "son livre", why: "Follow the noun: livre is masculine." },
    { id: "this-hotel", type: "gap", prompt: "“This hotel is nice.”", before: "", after: " hôtel est beau.", accept: ["cet"], why: "Masculine and a vowel sound: cet." },
    { id: "which-languages", type: "order", prompt: "Ask: “Which languages do you speak?”", tiles: ["parles-tu ?", "langues", "Quelles", "Quel"], answer: ["Quelles", "langues", "parles-tu ?"], why: "Langues is feminine and plural." },
    { id: "hear-my", type: "listen", prompt: "What do you hear?", audio: "leur maison, leurs amis", options: ["notre maison, nos amis", "votre maison, vos amis", "leur maison, leurs amis"], why: "Leur means their." },
  ],
};

export const going: Lesson = {
  id: "going-places",
  title: "Going to places",
  summary: "Say where you go, where you come from, and where things are.",
  notes: [
    { title: "Aller: to go", body: ["This verb looks like an -er verb, but it has its own forms."], blocks: [verb("to go", "je [vais]", "tu [vas]", "il [va]", "nous [allons]", "vous [allez]", "ils [vont]")] },
    {
      title: "To a place in town",
      body: ["*à* joins with *le* and *les*, but not with *la* or *l’*."],
      blocks: [
        pattern([["à", "to"], ["le", "the", "m"], ["= au", "to the", "m"]], ["Je vais [au] marché.", "I’m going to the market."]),
        choose("What kind of place?", ["masculine", "Je vais [au] cinéma.", "I’m going to the cinema.", "m"], ["feminine", "Je vais [à la] gare.", "I’m going to the station.", "f"], ["vowel sound", "Je vais [à l’]hôpital.", "I’m going to the hospital."], ["more than one", "Je vais [aux] toilettes.", "I’m going to the toilet.", "p"], ["a person", "Je vais [chez] le médecin.", "I’m going to the doctor’s.", "b"]),
      ],
    },
    {
      title: "To a city or a country",
      body: ["Most countries that end in -e are feminine. *le Mexique* is one exception."],
      blocks: [choose("Where to?", ["a city", "[à] Katmandou", "to, in Kathmandu", "b"], ["feminine, or starts with a vowel", "[en] France", "to, in France", "f"], ["masculine", "[au] Népal", "to, in Nepal", "m"], ["plural", "[aux] États-Unis", "to, in the United States", "p"])],
    },
    {
      title: "Where are you from?",
      body: ["Use *venir* and a form of *de*. It follows the same groups."],
      blocks: [cards(["a city", "Je viens [de] Pokhara.", "I come from Pokhara.", "b"], ["feminine", "Je viens [de] France.", "I come from France.", "f"], ["vowel sound", "Je viens [d’]Inde.", "I come from India."], ["masculine", "Je viens [du] Népal.", "I come from Nepal.", "m"], ["plural", "Je viens [des] États-Unis.", "I come from the United States.", "p"])],
    },
    {
      title: "Where is the ball?",
      body: ["Look at the ball and the box."],
      blocks: [
        pictures([{ place: "in" }, "dans la boîte", "in the box"], [{ place: "on" }, "sur la boîte", "on the box"], [{ place: "under" }, "sous la boîte", "under the box"], [{ place: "front" }, "devant la boîte", "in front of the box"], [{ place: "behind" }, "derrière la boîte", "behind the box"], [{ place: "next" }, "à côté de la boîte", "next to the box"], [{ place: "between" }, "entre les boîtes", "between the boxes"], [{ place: "far" }, "loin de la boîte", "far from the box"]),
      ],
    },
  ],
  exercises: [
    { id: "to-nepal", type: "choice", prompt: "“I live in Nepal.”", options: ["J’habite en Népal.", "J’habite à Népal.", "J’habite au Népal."], answer: "J’habite au Népal.", why: "Le Népal is masculine: au." },
    { id: "to-market", type: "gap", prompt: "“I’m going to the market.” (le marché)", before: "Je vais ", after: " marché.", accept: ["au"], why: "À + le = au." },
    { id: "they-go", type: "choice", prompt: "“They go to the station.”", options: ["Ils vont à la gare.", "Ils va à la gare.", "Ils vont au gare."], answer: "Ils vont à la gare.", why: "Ils vont, and gare is feminine." },
    { id: "places", type: "match", prompt: "Match the places.", pairs: [["sur", "on"], ["sous", "under"], ["devant", "in front of"], ["derrière", "behind"]], why: "Sur and sous sound close. Listen to them again." },
    { id: "from-nepal", type: "order", prompt: "Say: “I come from Nepal.”", tiles: ["du", "viens", "Népal.", "Je", "de"], answer: ["Je", "viens", "du", "Népal."], why: "De + le = du." },
    { id: "hear-place", type: "listen", prompt: "Where is the ball?", audio: "sous la boîte", options: ["sur la boîte", "sous la boîte", "dans la boîte"], why: "Sous has the “oo” sound." },
  ],
};

export const doing: Lesson = {
  id: "do-and-play",
  title: "Hobbies: faire and jouer",
  summary: "Talk about sport, music and housework, and say how often.",
  notes: [
    { title: "Two useful verbs", body: ["*faire* means to do or make. *jouer* means to play."], blocks: [verb("to do, to make", "je [fais]", "tu [fais]", "il [fait]", "nous [faisons]", "vous [faites]", "ils [font]"), verb("to play", "je jou[e]", "tu jou[es]", "il jou[e]", "nous jou[ons]", "vous jou[ez]", "ils jou[ent]")] },
    {
      title: "Faire, jouer à or jouer de?",
      body: ["Ask yourself what kind of activity it is."],
      blocks: [
        choose("What is the activity?", ["a game or ball sport: jouer à", "Je joue [au] football.", "I play football.", "a"], ["music: jouer de", "Je joue [de la] guitare.", "I play the guitar.", "b"], ["any other activity: faire de", "Je fais [de la] natation.", "I swim.", "c"]),
        cards(["game", "jouer [aux] cartes", "to play cards", "a"], ["game", "jouer [aux] échecs", "to play chess", "a"], ["music", "jouer [du] piano", "to play the piano", "b"], ["activity", "faire [du] vélo", "to cycle", "c"], ["activity", "faire [de la] randonnée", "to hike", "c"], ["activity", "faire [du] sport", "to do sport", "c"]),
      ],
    },
    { title: "Everyday jobs with faire", body: ["Learn each one as a whole phrase."], words: words(["faire les courses", "to do the shopping"], ["faire la cuisine", "to cook"], ["faire la vaisselle", "to wash the dishes"], ["faire le ménage", "to clean the house"], ["faire la queue", "to wait in line"], ["faire attention", "to be careful"], ["faire une promenade", "to go for a walk"]) },
    {
      title: "How often?",
      body: ["Put the time words at the end."],
      blocks: [
        line(["une fois par mois", "once a month"], ["une fois par semaine", "once a week"], ["deux fois par semaine", "twice a week"], ["tous les jours", "every day"]),
        pattern([["deux", "number", "a"], ["fois par", "times a"], ["semaine", "time", "b"]], ["Je fais du sport deux fois par semaine.", "I do sport twice a week."]),
      ],
    },
    { title: "A moment or a length?", body: ["The longer word means the whole length of time."], blocks: [cards(["a moment", "le matin", "in the morning", "a"], ["the whole time", "toute la matin[ée]", "all morning", "b"], ["a moment", "le soir", "in the evening", "a"], ["the whole time", "toute la soir[ée]", "all evening", "b"])] },
  ],
  exercises: [
    { id: "guitar", type: "gap", prompt: "“I play the guitar.”", before: "Je joue ", after: " guitare.", accept: ["de la"], why: "Music takes jouer de, and guitare is feminine." },
    { id: "swim", type: "choice", prompt: "“I swim.”", options: ["Je joue à la natation.", "Je fais de la natation.", "Je joue de la natation."], answer: "Je fais de la natation.", why: "You don’t play swimming. Use faire." },
    { id: "twice", type: "order", prompt: "Say: “twice a week”.", tiles: ["semaine", "fois", "deux", "par", "jour"], answer: ["deux", "fois", "par", "semaine"], why: "Number + fois par + time." },
    { id: "jobs", type: "match", prompt: "Match the jobs.", pairs: [["faire les courses", "to do the shopping"], ["faire la cuisine", "to cook"], ["faire la vaisselle", "to wash the dishes"], ["faire attention", "to be careful"]], why: "One verb, many meanings." },
    { id: "hear-hobby", type: "listen", prompt: "What do you hear?", audio: "jouer du piano", options: ["jouer aux échecs", "jouer du piano", "faire du vélo"], why: "Du piano: music takes de." },
  ],
};

export const erVerbs: Lesson = {
  id: "er-verbs",
  title: "The -er verb pattern",
  summary: "One pattern gives you hundreds of verbs.",
  notes: [
    {
      title: "Cut and add",
      body: ["Take the verb, cut the -er, and add an ending."],
      blocks: [
        pattern([["parler", "to speak"], ["→ parl", "cut -er"], ["ons", "add", "v"]], ["nous parl[ons]", "we speak"]),
        verb("to speak", "je parl[e]", "tu parl[es]", "il parl[e]", "nous parl[ons]", "vous parl[ez]", "ils parl[ent]"),
        tip("Four of the six forms sound the same: *parle*, *parles*, *parle*, *parlent*. The ending -ent is silent."),
      ],
    },
    { title: "Verbs that follow it", body: ["Learn the verb and you have all its forms."], words: words(["habiter", "to live"], ["travailler", "to work"], ["regarder", "to watch"], ["écouter", "to listen"], ["manger", "to eat"], ["chercher", "to look for"], ["donner", "to give"], ["étudier", "to study"]) },
    { title: "Two verbs together", body: ["Only the first verb changes. The second keeps its full form."], blocks: [pattern([["J’aime", "changes", "v"], ["danser", "stays the same"]], ["J’aime danser.", "I like dancing."], ["Tu détestes cuisiner.", "You hate cooking."], ["Nous préférons marcher.", "We prefer walking."])] },
    {
      title: "Small spelling changes",
      body: ["A few verbs change a letter to keep the sound right."],
      blocks: [cards(["-ger adds e", "nous mang[e]ons", "we eat", "v"], ["-cer uses ç", "nous commen[ç]ons", "we start", "v"], ["e becomes è", "j’ach[è]te", "I buy", "v"], ["double the l", "je m’appe[ll]e", "my name is", "v"], ["y becomes i", "je netto[i]e", "I clean", "v"])],
    },
    {
      title: "Ask, refuse, order",
      body: ["Start from the simple sentence and change one thing."],
      blocks: [
        cards(["say it", "Tu parles français.", "You speak French.", "a"], ["ask it", "[Est-ce que] tu parles français ?", "Do you speak French?", "b"], ["refuse it", "Tu [ne] parles [pas] français.", "You don’t speak French.", "n"], ["order it", "Parle français !", "Speak French!", "c"], ["right now", "Je suis [en train de] manger.", "I’m eating right now.", "a"]),
        tip("For an order, drop the person. With -er verbs, tu also loses its s: *Parle !*"),
      ],
    },
  ],
  exercises: [
    { id: "we-work", type: "gap", prompt: "“We work.” (travailler)", before: "Nous ", after: ".", accept: ["travaillons"], why: "Nous takes -ons." },
    { id: "they-watch", type: "choice", prompt: "“They watch a film.”", options: ["Ils regardez un film.", "Ils regarde un film.", "Ils regardent un film."], answer: "Ils regardent un film.", why: "Ils takes -ent, and it is silent." },
    { id: "like-dance", type: "order", prompt: "Say: “I like dancing.”", tiles: ["danser.", "danse.", "J’aime"], answer: ["J’aime", "danser."], why: "The second verb keeps its full form." },
    { id: "endings", type: "match", prompt: "Match the person and the ending.", pairs: [["tu", "-es"], ["nous", "-ons"], ["vous", "-ez"], ["ils", "-ent"]], why: "These endings fit every regular -er verb." },
    { id: "hear-er", type: "listen", prompt: "What do you hear?", audio: "nous commençons", options: ["nous mangeons", "nous commençons", "nous parlons"], why: "Ç keeps the s sound." },
  ],
};

export const adverbs: Lesson = {
  id: "how-and-how-much",
  title: "How, when and how much",
  summary: "Add detail: slowly, often, here, a lot.",
  notes: [
    {
      title: "Make a “-ly” word",
      body: ["English adds -ly. French adds -ment, usually to the feminine form."],
      blocks: [
        pattern([["doux", "masculine", "m"], ["→ douce", "feminine", "f"], ["ment", "-ly", "a"]], ["douce[ment]", "gently"], ["lente[ment]", "slowly"], ["sérieuse[ment]", "seriously"]),
        cards(["ends in a vowel: just add", "facile[ment]", "easily", "a"], ["-ent becomes -emment", "réc[emment]", "recently", "b"], ["-ant becomes -amment", "cour[amment]", "fluently", "b"], ["special", "bien", "well", "c"], ["special", "mal", "badly", "c"]),
      ],
    },
    { title: "How often?", body: ["This word goes just after the verb: *Je mange souvent ici.*"], blocks: [line(["jamais", "never", "n"], ["rarement", "rarely"], ["parfois", "sometimes"], ["souvent", "often"], ["toujours", "always", "a"]), tip("*jamais* takes the place of pas: *Je ne fume jamais.*")] },
    { title: "When?", body: ["These words can start the sentence. Use them to tell a story in order."], blocks: [line(["d’abord", "first"], ["ensuite", "then"], ["enfin", "finally"])], words: words(["maintenant", "now"], ["déjà", "already"], ["tôt", "early"], ["tard", "late"], ["tout de suite", "right away"], ["longtemps", "for a long time"]) },
    { title: "Where?", body: ["Learn them in pairs."], words: words(["ici, là-bas", "here, over there"], ["dedans, dehors", "inside, outside"], ["en haut, en bas", "upstairs, downstairs"], ["près, loin", "near, far"], ["partout, nulle part", "everywhere, nowhere"]) },
    {
      title: "How much?",
      body: ["Before a noun, every amount takes *de*. Never du or des."],
      blocks: [
        line(["un peu de sel", "a little salt"], ["assez de sel", "enough salt"], ["beaucoup de sel", "a lot of salt"], ["trop de sel", "too much salt"]),
        pattern([["une bouteille", "amount", "a"], ["de", "of"], ["lait", "thing"]], ["une bouteille de lait", "a bottle of milk"], ["un paquet de biscuits", "a packet of biscuits"], ["une tranche de pain", "a slice of bread"], ["un litre d’eau", "a litre of water"]),
      ],
      words: words(["Combien de livres ?", "How many books?"], ["Ça coûte combien ?", "How much does it cost?"]),
    },
  ],
  exercises: [
    { id: "slowly", type: "gap", prompt: "Make “slowly” from lent, lente.", before: "Il parle ", after: ".", accept: ["lentement"], why: "Feminine lente + ment." },
    { id: "often", type: "order", prompt: "Say: “I often eat here.”", tiles: ["ici.", "souvent", "Je", "mange"], answer: ["Je", "mange", "souvent", "ici."], why: "The word goes after the verb." },
    { id: "too-much", type: "choice", prompt: "“Too much salt”", options: ["trop du sel", "trop de sel", "trop le sel"], answer: "trop de sel", why: "After an amount, use de." },
    { id: "scale", type: "match", prompt: "Match how often.", pairs: [["jamais", "never"], ["parfois", "sometimes"], ["souvent", "often"], ["toujours", "always"]], why: "Remember them as a line from never to always." },
    { id: "hear-amount", type: "listen", prompt: "What do you hear?", audio: "assez de sel", options: ["beaucoup de sel", "un peu de sel", "assez de sel"], why: "Assez means enough." },
  ],
};

export const verbFamilies: Lesson = {
  id: "verb-families",
  title: "Three verb families",
  summary: "Know the family and you can guess the endings.",
  notes: [
    { title: "Find the family", body: ["Look at the last letters of the full verb."], blocks: [choose("How does the verb end?", ["-er: family 1", "parl[er]", "to speak", "a"], ["-ir, with -iss- for nous: family 2", "fin[ir]", "to finish", "b"], ["the rest: family 3", "prend[re]", "to take", "c"]), tip("*aller* ends in -er but belongs to family 3. It always goes its own way.")] },
    { title: "Family 2: finir", body: ["The plural forms have a double s in the middle."], blocks: [verb("to finish", "je fin[is]", "tu fin[is]", "il fin[it]", "nous fin[issons]", "vous fin[issez]", "ils fin[issent]")], words: words(["choisir", "to choose"], ["remplir", "to fill"], ["réussir", "to succeed"], ["grandir", "to grow"], ["obéir", "to obey"]) },
    { title: "Family 3: learn the common ones", body: ["These verbs have their own forms, but the endings are often -s, -s, -t."], blocks: [verb("to take", "je prend[s]", "tu prend[s]", "il prend", "nous pren[ons]", "vous pren[ez]", "ils prenn[ent]"), verb("to go out", "je sor[s]", "tu sor[s]", "il sor[t]", "nous sort[ons]", "vous sort[ez]", "ils sort[ent]")] },
    { title: "One present, two meanings", body: ["French has no “-ing” form. The simple present does both jobs."], blocks: [cards(["every day", "Je lis le soir.", "I read in the evening.", "a"], ["now", "Je lis un livre.", "I’m reading a book.", "b"])] },
    { title: "The full form", body: ["Use the verb as you find it in the dictionary after small words, and on signs."], blocks: [cards(["after pour", "pour [apprendre]", "in order to learn", "a"], ["after sans", "sans [parler]", "without speaking", "a"], ["after a question word", "Où [manger] ?", "Where can we eat?", "b"], ["on a sign", "Ne pas [entrer]", "Do not enter", "n"])] },
  ],
  exercises: [
    { id: "we-finish", type: "gap", prompt: "“We finish.” (finir)", before: "Nous ", after: ".", accept: ["finissons"], why: "Family 2 has -issons." },
    { id: "family", type: "choice", prompt: "Which verb is in family 2?", options: ["prendre", "choisir", "aller"], answer: "choisir", why: "Nous choisissons has -iss-." },
    { id: "she-chooses", type: "choice", prompt: "“She chooses a book.”", options: ["Elle choisit un livre.", "Elle choisis un livre.", "Elle choise un livre."], answer: "Elle choisit un livre.", why: "Il and elle take -it." },
    { id: "without", type: "order", prompt: "Say: “without speaking”.", tiles: ["parle", "sans", "parler"], answer: ["sans", "parler"], why: "After sans, use the full form." },
    { id: "hear-family", type: "listen", prompt: "Who is it?", audio: "ils finissent", options: ["il finit", "ils finissent", "vous finissez"], why: "The s sound at the end tells you there are many." },
  ],
};

export const routine: Lesson = {
  id: "my-day",
  title: "My day, can, must and want",
  summary: "Describe your day and say what you can, must or want to do.",
  notes: [
    {
      title: "Verbs that turn back to you",
      body: ["In *je me lave* you wash yourself. The small word changes with the person."],
      blocks: [pattern([["je", "who"], ["me", "myself", "b"], ["lave", "verb", "v"]], ["Je me lave.", "I wash."], ["Il se rase.", "He shaves."]), verb("to get up", "je [me] lève", "tu [te] lèves", "il [se] lève", "nous [nous] levons", "vous [vous] levez", "ils [se] lèvent")],
    },
    {
      title: "A day on the clock",
      body: ["Touch each step of the day."],
      blocks: [pictures([{ clock: [6, 30] }, "Je me réveille.", "I wake up."], [{ clock: [6, 45] }, "Je me lève.", "I get up."], [{ clock: [7, 0] }, "Je me douche.", "I shower."], [{ clock: [7, 15] }, "Je m’habille.", "I get dressed."], [{ clock: [8, 0] }, "Je vais au travail.", "I go to work."], [{ clock: [22, 30] }, "Je me couche.", "I go to bed."])],
    },
    { title: "Say no", body: ["*ne* goes before the small word, *pas* after the verb."], blocks: [pattern([["Je", "who"], ["ne", "not", "n"], ["me lève", "verb", "v"], ["pas", "not", "n"], ["tôt", "early"]], ["Je ne me lève pas tôt.", "I don’t get up early."])] },
    {
      title: "Can, must, want",
      body: ["These three open the door to every other verb. The next verb keeps its full form."],
      blocks: [
        cards(["want", "je veu[x], nous voul[ons]", "I want, we want", "a"], ["can", "je peu[x], nous pouv[ons]", "I can, we can", "b"], ["must", "je doi[s], nous dev[ons]", "I must, we must", "c"]),
        pattern([["Je", "who"], ["dois", "must", "v"], ["me lever", "full form"]], ["Je dois me lever.", "I have to get up."], ["Tu peux venir demain ?", "Can you come tomorrow?"], ["Elle veut dormir.", "She wants to sleep."]),
      ],
    },
    { title: "Food through the day", body: ["Three meals and what goes with them."], words: words(["le petit déjeuner", "breakfast"], ["le déjeuner", "lunch"], ["le dîner", "dinner"], ["le poulet", "chicken"], ["les légumes", "vegetables"], ["les lentilles", "lentils"], ["le lait", "milk"], ["le jus de fruits", "fruit juice"]) },
  ],
  exercises: [
    { id: "she-gets-up", type: "gap", prompt: "“She gets up.”", before: "Elle ", after: " lève.", accept: ["se"], why: "Il and elle take se." },
    { id: "must-sleep", type: "choice", prompt: "“I have to sleep.”", options: ["Je dois dors.", "Je dois dormir.", "Je dormir dois."], answer: "Je dois dormir.", why: "After dois, use the full form." },
    { id: "not-early", type: "order", prompt: "Say: “I don’t get up early.”", tiles: ["pas", "tôt.", "me lève", "Je", "ne"], answer: ["Je", "ne", "me lève", "pas", "tôt."], why: "Ne comes before me." },
    { id: "day", type: "match", prompt: "Match the day.", pairs: [["Je me réveille.", "I wake up."], ["Je m’habille.", "I get dressed."], ["Je me douche.", "I shower."], ["Je me couche.", "I go to bed."]], why: "All of them have me, or m’ before a vowel sound." },
    { id: "hear-modal", type: "listen", prompt: "What do you hear?", audio: "Elle veut dormir.", options: ["Elle peut dormir.", "Elle veut dormir.", "Elle doit dormir."], why: "Veut is wants. Peut is can." },
  ],
};
