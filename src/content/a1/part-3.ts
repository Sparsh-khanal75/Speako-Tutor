import type { Lesson } from "../types";
import { cards, choose, line, pattern, tip, verb, words } from "./kit";

export const soon: Lesson = {
  id: "just-now-and-soon",
  title: "Just now, soon and later",
  summary: "Move any action back or forward in time.",
  notes: [
    { title: "One line of time", body: ["One action, four places on the line."], blocks: [line(["Je viens de manger.", "just now", "a"], ["Je mange.", "now", "v"], ["Je vais manger.", "soon", "b"], ["Je mangerai.", "later", "c"])] },
    { title: "Soon: aller + verb", body: ["It works like “going to” in English."], blocks: [pattern([["Je", "who"], ["vais", "aller", "v"], ["partir", "full form"]], ["Je vais partir.", "I’m going to leave."], ["Nous allons voir un film.", "We’re going to see a film."], ["Elle va se coucher.", "She’s going to go to bed."])] },
    { title: "Just now: venir de + verb", body: ["You “come from” doing it."], blocks: [pattern([["Je", "who"], ["viens", "venir", "v"], ["de", "from"], ["manger", "full form"]], ["Le train vient d’arriver.", "The train has just arrived."], ["Nous venons de finir.", "We have just finished."]), verb("to come", "je vien[s]", "tu vien[s]", "il vien[t]", "nous ven[ons]", "vous ven[ez]", "ils vienn[ent]")] },
    { title: "Say no", body: ["*ne* and *pas* go around the first verb only."], blocks: [pattern([["Je", "who"], ["ne", "not", "n"], ["vais", "first verb", "v"], ["pas", "not", "n"], ["sortir", "full form"]], ["Je ne vais pas sortir.", "I’m not going to go out."])] },
    {
      title: "Later: the future",
      body: ["Keep the whole verb and add endings that look like *avoir*."],
      blocks: [
        verb("will speak", "je parler[ai]", "tu parler[as]", "il parler[a]", "nous parler[ons]", "vous parler[ez]", "ils parler[ont]"),
        cards(["-re loses its e", "je vendr[ai]", "I will sell", "v"], ["to be", "je [ser]ai", "I will be", "b"], ["to have", "j’[aur]ai", "I will have", "b"], ["to go", "j’[ir]ai", "I will go", "b"]),
      ],
    },
  ],
  exercises: [
    { id: "going-to", type: "gap", prompt: "“We’re going to leave.”", before: "Nous ", after: " partir.", accept: ["allons"], why: "Aller + full verb." },
    { id: "just-eaten", type: "choice", prompt: "“I have just eaten.”", options: ["Je vais manger.", "Je viens de manger.", "Je mangerai."], answer: "Je viens de manger.", why: "Venir de is for just now." },
    { id: "not-going", type: "order", prompt: "Say: “I’m not going to go out.”", tiles: ["sortir.", "pas", "ne", "Je", "vais"], answer: ["Je", "ne", "vais", "pas", "sortir."], why: "Ne and pas go around vais." },
    { id: "future-stems", type: "match", prompt: "Match the future.", pairs: [["je serai", "I will be"], ["j’aurai", "I will have"], ["j’irai", "I will go"], ["je parlerai", "I will speak"]], why: "The endings are the same. Only the start is special." },
    { id: "hear-time", type: "listen", prompt: "What do you hear?", audio: "Le train vient d’arriver.", options: ["Le train va arriver.", "Le train vient d’arriver.", "Le train arrive."], why: "Vient d’ means it has just happened." },
  ],
};

export const past: Lesson = {
  id: "what-you-did",
  title: "What you did yesterday",
  summary: "Tell a story in the past with two small parts.",
  notes: [
    { title: "Two parts", body: ["Take *avoir* or *être* in the present, then add the past form of the verb."], blocks: [pattern([["J’", "who"], ["ai", "avoir", "v"], ["mangé", "past form", "b"]], ["J’ai mangé.", "I ate."], ["Nous avons regardé un film.", "We watched a film."])] },
    {
      title: "Make the past form",
      body: ["The ending of the verb tells you what to add."],
      blocks: [
        choose("How does the verb end?", ["-er becomes -é", "parler, parl[é]", "to speak, spoken", "a"], ["-ir becomes -i", "finir, fin[i]", "to finish, finished", "b"], ["-re becomes -u", "vendre, vend[u]", "to sell, sold", "c"]),
      ],
      words: words(["faire, fait", "to do, done"], ["prendre, pris", "to take, taken"], ["voir, vu", "to see, seen"], ["boire, bu", "to drink, drunk"], ["lire, lu", "to read, read"], ["écrire, écrit", "to write, written"], ["avoir, eu", "to have, had"], ["être, été", "to be, been"]),
    },
    {
      title: "Avoir or être?",
      body: ["Most verbs take avoir. Verbs of coming, going and changing take être."],
      blocks: [
        choose("What kind of verb?", ["most verbs", "J’[ai] acheté du pain.", "I bought some bread.", "a"], ["coming, going, changing", "Je [suis] allé au marché.", "I went to the market.", "b"], ["turns back to you", "Je me [suis] levé tôt.", "I got up early.", "c"]),
        cards(["go, come", "allé, venu", "gone, come", "b"], ["arrive, leave", "arrivé, parti", "arrived, left", "b"], ["go in, go out", "entré, sorti", "gone in, gone out", "b"], ["go up, go down", "monté, descendu", "gone up, gone down", "b"], ["be born, die", "né, mort", "born, dead", "b"], ["stay, fall", "resté, tombé", "stayed, fallen", "b"]),
      ],
    },
    { title: "With être, it matches", body: ["The past form acts like a describing word."], blocks: [cards(["masculine", "Il est parti.", "He left.", "m"], ["feminine", "Elle est parti[e].", "She left.", "f"], ["many", "Ils sont parti[s].", "They left.", "p"], ["many, only women", "Elles sont parti[es].", "They left.", "p"])] },
    { title: "Say no and say when", body: ["*ne* and *pas* go around the first part."], blocks: [pattern([["Je", "who"], ["n’", "not", "n"], ["ai", "avoir", "v"], ["pas", "not", "n"], ["compris", "past form", "b"]], ["Je n’ai pas compris.", "I didn’t understand."]), line(["il y a trois jours", "three days ago"], ["avant-hier", "the day before yesterday"], ["hier", "yesterday"], ["ce matin", "this morning"])] },
  ],
  exercises: [
    { id: "ate", type: "gap", prompt: "“I ate.” (manger)", before: "J’ai ", after: ".", accept: ["mangé"], strictAccents: true, why: "-er becomes -é." },
    { id: "went", type: "choice", prompt: "“I went to the market.”", options: ["J’ai allé au marché.", "Je suis allé au marché.", "Je vais au marché."], answer: "Je suis allé au marché.", why: "Aller takes être." },
    { id: "she-left", type: "choice", prompt: "“She left.”", options: ["Elle est parti.", "Elle a partie.", "Elle est partie."], answer: "Elle est partie.", why: "With être, add e for a woman." },
    { id: "past-forms", type: "match", prompt: "Match the past forms.", pairs: [["faire", "fait"], ["prendre", "pris"], ["voir", "vu"], ["boire", "bu"]], why: "These come up every day. Learn them by heart." },
    { id: "didnt", type: "order", prompt: "Say: “I didn’t understand.”", tiles: ["compris.", "n’ai", "Je", "pas", "suis"], answer: ["Je", "n’ai", "pas", "compris."], why: "Ne and pas go around ai." },
    { id: "hear-past", type: "listen", prompt: "What do you hear?", audio: "Je me suis levé tôt.", options: ["Je me lève tôt.", "Je me suis levé tôt.", "Je vais me lever tôt."], why: "Suis levé is the past." },
  ],
};

export const joins: Lesson = {
  id: "accents-and-joins",
  title: "Accents and joined sounds",
  summary: "Read the marks and link your words like a French speaker.",
  notes: [
    {
      title: "Five marks",
      body: ["Most accents tell you how to say the letter."],
      blocks: [
        cards(["é: mouth almost closed", "l’[é]t[é]", "the summer", "a"], ["è: mouth open", "la m[è]re", "the mother", "b"], ["ê: open, like è", "la f[ê]te", "the party", "b"], ["ç: s sound", "le fran[ç]ais", "French", "c"], ["ë: say both vowels", "No[ë]l", "Christmas", "c"]),
        tip("On a and u, the mark only tells two words apart: *ou* means or, *où* means where."),
      ],
    },
    { title: "Hard and soft g", body: ["It works like c. The next letter decides."], blocks: [choose("What comes after g?", ["a, o or u: as in “go”", "le [g]âteau", "the cake", "a"], ["e or i: soft", "la [g]irafe", "the giraffe", "b"], ["gu + e or i: as in “go”", "la [gu]erre", "the war", "a"], ["ge + a or o: soft", "le pi[ge]on", "the pigeon", "b"])] },
    {
      title: "Join your words",
      body: ["A silent last letter wakes up when the next word starts with a vowel sound."],
      blocks: [
        cards(["s sounds like z", "le[s‿a]mis", "the friends", "a"], ["x sounds like z", "deu[x‿h]eures", "two o’clock", "a"], ["d sounds like t", "un gran[d‿h]omme", "a great man", "b"], ["n is heard", "u[n‿a]mi", "a friend", "c"], ["t is heard", "c’es[t‿i]ci", "it’s here", "c"]),
        cards(["never after et", "un café et | un thé", "a coffee and a tea", "n"], ["never before some h words", "les | héros", "the heroes", "n"]),
        tip("Take care: *les héros* with a z sound would be “the zeros”!"),
      ],
    },
    { title: "The helping t", body: ["When two vowels meet in a question, French puts a t between them."], blocks: [pattern([["Parle", "verb", "v"], ["t", "helper", "b"], ["elle", "who", "f"]], ["Parle-[t]-elle français ?", "Does she speak French?"], ["Y a-[t]-il un bus ?", "Is there a bus?"])] },
    {
      title: "À and de join too",
      body: ["Only le and les join. La and l’ stay as they are."],
      blocks: [
        cards(["à + le", "[au] bureau", "at the office", "m"], ["à + la", "[à la] maison", "at home", "f"], ["à + les", "[aux] enfants", "to the children", "p"], ["de + le", "[du] bureau", "from the office", "m"], ["de + la", "[de la] maison", "from the house", "f"], ["de + les", "[des] enfants", "of the children", "p"]),
        tip("Names never join: *le livre de Léa*. After mon, ma or mes there is no joining either: *à mon ami*."),
      ],
    },
  ],
  exercises: [
    { id: "mother", type: "gap", prompt: "Write “mother” with its accent.", before: "la ", after: "", accept: ["mère"], strictAccents: true, why: "Open sound: è." },
    { id: "or-where", type: "choice", prompt: "“Where is the station?”", options: ["Ou est la gare ?", "Où est la gare ?"], answer: "Où est la gare ?", why: "Où with the mark means where." },
    { id: "joined", type: "choice", prompt: "Where do you hear a z?", options: ["les amis", "les héros", "les livres"], answer: "les amis", why: "The s of les joins the vowel of amis." },
    { id: "speaks", type: "order", prompt: "Ask: “Does she speak French?”", tiles: ["-elle", "français ?", "-t", "Parle", "-s"], answer: ["Parle", "-t", "-elle", "français ?"], why: "A t separates the two vowels." },
    { id: "contract", type: "match", prompt: "Match the sums.", pairs: [["à + le", "au"], ["à + les", "aux"], ["de + le", "du"], ["de + les", "des"]], why: "Only le and les join." },
    { id: "hear-join", type: "listen", prompt: "What do you hear?", audio: "deux heures", options: ["dix heures", "deux heures", "douze heures"], why: "The x of deux sounds like z here." },
  ],
};

export const people: Lesson = {
  id: "people-and-jobs",
  title: "Bodies, looks and jobs",
  summary: "Name the body, describe a person and say what they do.",
  notes: [
    {
      title: "The body",
      body: ["Find the number on the drawing, then touch the word."],
      blocks: [
        {
          type: "body",
          parts: [
            { at: [100, 22], fr: "la tête", en: "head" }, { at: [100, 72], fr: "le cou", en: "neck" }, { at: [66, 90], fr: "l’épaule", en: "shoulder" },
            { at: [47, 128], fr: "le bras", en: "arm" }, { at: [34, 176], fr: "la main", en: "hand" }, { at: [100, 140], fr: "le ventre", en: "belly" },
            { at: [118, 226], fr: "le genou", en: "knee" }, { at: [82, 250], fr: "la jambe", en: "leg" }, { at: [120, 291], fr: "le pied", en: "foot" },
          ],
        },
      ],
    },
    { title: "The face", body: ["One eye is *un œil*, but two are *des yeux*."], words: words(["le visage", "face"], ["les yeux", "eyes"], ["le nez", "nose"], ["la bouche", "mouth"], ["l’oreille", "ear"], ["les dents", "teeth"], ["les cheveux", "hair"]) },
    {
      title: "Describe someone",
      body: ["Ask yourself: is it what they are, or what they have?"],
      blocks: [
        choose("What are you describing?", ["the whole person: être", "Elle [est] grande.", "She is tall.", "a"], ["hair, eyes, a beard: avoir", "Il [a] les cheveux courts.", "He has short hair.", "b"], ["glasses, clothes: porter", "Elle [porte] des lunettes.", "She wears glasses.", "c"]),
      ],
      words: words(["de taille moyenne", "of average height"], ["mince", "slim"], ["les cheveux longs", "long hair"], ["les cheveux frisés", "curly hair"], ["une vingtaine d’années", "about twenty years old"]),
    },
    {
      title: "Jobs come in pairs",
      body: ["The ending tells you how to make the feminine form. After je suis, use no article: *Je suis médecin.*"],
      blocks: [
        cards(["add e", "avocat, avocat[e]", "lawyer", "f"], ["-ien becomes -ienne", "music[ien], music[ienne]", "musician", "f"], ["-er becomes -ère", "infirmi[er], infirmi[ère]", "nurse", "f"], ["-teur becomes -trice", "ac[teur], ac[trice]", "actor", "f"], ["-eur becomes -euse", "vend[eur], vend[euse]", "salesperson", "f"], ["no change", "journaliste, journaliste", "journalist"]),
      ],
      words: words(["Quel est votre métier ?", "What is your job?"], ["Je suis ingénieur.", "I’m an engineer."], ["Je suis cuisinière.", "I’m a cook. (woman)"]),
    },
    {
      title: "Me, you, him",
      body: ["To add weight to a person, or to answer without a verb, use the strong form."],
      blocks: [
        cards(["je", "moi", "me"], ["tu", "toi", "you"], ["il", "lui", "him", "m"], ["elle", "elle", "her", "f"], ["nous, vous", "nous, vous", "us, you"], ["ils", "eux", "them", "m"], ["elles", "elles", "them, only women", "f"]),
        cards(["compare", "[Moi], j’aime le thé. Et [toi] ?", "Me, I like tea. And you?", "a"], ["agree", "[Moi] aussi.", "Me too.", "b"], ["after a small word", "avec [eux]", "with them", "c"]),
      ],
    },
  ],
  exercises: [
    { id: "body-match", type: "match", prompt: "Match the body.", pairs: [["la tête", "head"], ["la main", "hand"], ["le pied", "foot"], ["le bras", "arm"]], why: "Main is feminine, even without an e." },
    { id: "glasses", type: "gap", prompt: "“She wears glasses.”", before: "Elle ", after: " des lunettes.", accept: ["porte"], why: "Porter is for clothes and glasses." },
    { id: "actress", type: "choice", prompt: "Un acteur, une…", options: ["acteuse", "actrice", "actère"], answer: "actrice", why: "-teur often becomes -trice." },
    { id: "doctor", type: "choice", prompt: "“I’m a doctor.”", options: ["Je suis un médecin.", "J’ai médecin.", "Je suis médecin."], answer: "Je suis médecin.", why: "No article before a job after je suis." },
    { id: "me-too", type: "order", prompt: "Say: “Me, I like tea.”", tiles: ["le thé.", "j’aime", "Moi,", "Je,"], answer: ["Moi,", "j’aime", "le thé."], why: "Moi is the strong form of je." },
    { id: "hear-person", type: "listen", prompt: "What do you hear?", audio: "Il a les cheveux courts.", options: ["Il a les cheveux longs.", "Il a les cheveux courts.", "Elle est grande."], why: "Court means short." },
  ],
};

export const aboutMe: Lesson = {
  id: "about-me",
  title: "Talk about yourself",
  summary: "Put it all together: country, languages, travel and free time.",
  notes: [
    {
      title: "Your introduction, block by block",
      body: ["Change the coloured parts and you have your own."],
      blocks: [
        cards(["name", "Je m’appelle [Asha].", "My name is Asha.", "a"], ["age", "J’ai [vingt-trois ans].", "I’m twenty-three.", "b"], ["home", "J’habite [à Katmandou].", "I live in Kathmandu.", "c"], ["country", "Je viens [du Népal].", "I come from Nepal.", "a"], ["work", "Je suis [étudiante].", "I’m a student.", "b"], ["languages", "Je parle [népali et anglais].", "I speak Nepali and English.", "c"], ["free time", "J’aime [lire].", "I like reading.", "a"]),
      ],
    },
    {
      title: "Nationality",
      body: ["It takes the same endings as other describing words, and has no capital letter."],
      blocks: [cards(["-ais, -aise", "népal[ais], népal[aise]", "Nepali", "f"], ["-ien, -ienne", "ind[ien], ind[ienne]", "Indian", "f"], ["-ain, -aine", "améric[ain], améric[aine]", "American", "f"], ["-ois, -oise", "chin[ois], chin[oise]", "Chinese", "f"], ["no change", "belge, belge", "Belgian"])],
    },
    {
      title: "Getting around",
      body: ["Do you sit inside it?"],
      blocks: [
        choose("Are you inside?", ["yes: en", "[en] bus", "by bus", "a"], ["no: à", "[à] vélo", "by bike", "b"]),
        cards(["inside", "en train", "by train", "a"], ["inside", "en avion", "by plane", "a"], ["inside", "en voiture", "by car", "a"], ["outside", "à pied", "on foot", "b"], ["outside", "à moto", "by motorbike", "b"]),
      ],
      words: words(["C’est rapide.", "It’s fast."], ["C’est lent.", "It’s slow."], ["C’est cher.", "It’s expensive."], ["C’est pratique.", "It’s practical."], ["C’est confortable.", "It’s comfortable."]),
    },
    {
      title: "Free time",
      body: ["Start with when, then say what you do."],
      blocks: [pattern([["Le week-end,", "when", "a"], ["je fais", "who and verb", "v"], ["de la randonnée", "what", "c"]], ["Le week-end, je fais de la randonnée.", "At the weekend, I go hiking."], ["Quand je suis libre, je lis.", "When I’m free, I read."], ["En vacances, je prends des photos.", "On holiday, I take photos."])],
      words: words(["nager", "to swim"], ["voyager", "to travel"], ["écouter de la musique", "to listen to music"], ["visiter un musée", "to visit a museum"], ["faire un pique-nique", "to have a picnic"]),
    },
    {
      title: "Ask someone else",
      body: ["Keep the talk going with these five questions."],
      words: words(["Tu viens d’où ?", "Where do you come from?"], ["Tu parles quelles langues ?", "Which languages do you speak?"], ["Tu fais quoi dans la vie ?", "What do you do?"], ["Comment tu vas au travail ?", "How do you get to work?"], ["Qu’est-ce que tu aimes faire ?", "What do you like doing?"]),
    },
  ],
  exercises: [
    { id: "nepali-woman", type: "gap", prompt: "A woman from Nepal", before: "Elle est ", after: ".", accept: ["népalaise"], why: "-ais becomes -aise." },
    { id: "by-bus", type: "choice", prompt: "“I go by bus.”", options: ["Je vais à bus.", "Je vais en bus.", "Je vais au bus."], answer: "Je vais en bus.", why: "You sit inside a bus: en." },
    { id: "on-foot", type: "gap", prompt: "“I go on foot.”", before: "Je vais ", after: " pied.", accept: ["à"], why: "Not inside anything: à." },
    { id: "questions", type: "match", prompt: "Match the questions.", pairs: [["Tu viens d’où ?", "Where do you come from?"], ["Tu fais quoi dans la vie ?", "What do you do?"], ["Tu as quel âge ?", "How old are you?"], ["Tu habites où ?", "Where do you live?"]], why: "In friendly speech, the question word can go last." },
    { id: "weekend", type: "order", prompt: "Say: “At the weekend, I go hiking.”", tiles: ["je fais", "Le week-end,", "randonnée.", "de la", "je joue"], answer: ["Le week-end,", "je fais", "de la", "randonnée."], why: "Hiking takes faire." },
    { id: "hear-me", type: "listen", prompt: "What do you hear?", audio: "Je viens du Népal.", options: ["J’habite au Népal.", "Je viens du Népal.", "Je vais au Népal."], why: "Viens du means come from." },
  ],
};
