import type { Lesson } from "../types";
import alphabetNotes from "../notes/alphabet";
import greetingsNotes from "../notes/greetings";
import numberPatternsNotes from "../notes/number-patterns";
import calendarWeatherNotes from "../notes/calendar-weather";
import articlesNotes from "../notes/articles";
import beAndHaveNotes from "../notes/be-and-have";
import adjectivesNotes from "../notes/adjectives";
import familyColoursNotes from "../notes/family-colours";

export const alphabet: Lesson = {
  id: "alphabet",
  title: "Letters and sounds",
  summary: "Say the alphabet, spell your name, and see the main sound patterns.",
  notes: alphabetNotes,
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
  notes: greetingsNotes,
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
  notes: numberPatternsNotes,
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
  notes: calendarWeatherNotes,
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
  notes: articlesNotes,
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
  notes: beAndHaveNotes,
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
  notes: adjectivesNotes,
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
  notes: familyColoursNotes,
  exercises: [
    { id: "join", type: "gap", prompt: "“It’s raining, so I’m staying here.”", before: "Il pleut, ", after: " je reste ici.", accept: ["donc"], why: "Donc means so." },
    { id: "family-pairs", type: "match", prompt: "Match the family.", pairs: [["le fils", "son"], ["la fille", "daughter"], ["le mari", "husband"], ["la femme", "wife"]], why: "Fils is said “feess”." },
    { id: "green-door", type: "choice", prompt: "“A green door”", options: ["une porte vert", "une verte porte", "une porte verte"], answer: "une porte verte", why: "Porte is feminine, and colours go after." },
    { id: "brown-shoes", type: "choice", prompt: "“Brown shoes”", options: ["des chaussures marron", "des chaussures marronnes", "des marron chaussures"], answer: "des chaussures marron", why: "Marron never changes." },
    { id: "hair", type: "order", prompt: "Say: “She has black hair.”", tiles: ["cheveux", "Elle", "les", "noirs.", "a", "est"], answer: ["Elle", "a", "les", "cheveux", "noirs."], why: "Use avoir for hair and eyes." },
    { id: "hear-family", type: "listen", prompt: "Who do you hear?", audio: "la sœur aînée", options: ["la sœur cadette", "le frère aîné", "la sœur aînée"], why: "Aînée is older, cadette is younger." },
  ],
};

