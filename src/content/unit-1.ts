import type { Lesson } from "./types";
import { sayHello } from "./say-hello";

const introduceYourself: Lesson = {
  id: "introduce-yourself",
  title: "Introduce yourself",
  summary: "Your name, your job, and the verb être.",
  notes: [
    {
      title: "Your name",
      body: [
        "*Je m’appelle* means “I call myself”. It is the normal way to give your name.",
        "To ask politely, say *Comment vous appelez-vous ?* With someone your age, say *Tu t’appelles comment ?*",
      ],
      words: [
        { fr: "Je m’appelle Asha.", en: "My name is Asha." },
        { fr: "Enchanté. / Enchantée.", en: "Pleased to meet you. (man / woman speaking)" },
      ],
    },
    {
      title: "Être, to be",
      body: [
        "*Être* is the most useful verb in French. The s at the end of suis and es is silent.",
        "Jobs take no “a”: *Je suis étudiant*, not “Je suis un étudiant”. A woman says *étudiante*, much as Nepali has राम्रो and राम्री.",
      ],
      words: [
        { fr: "je suis", en: "I am" },
        { fr: "tu es", en: "you are (तिमी)" },
        { fr: "il est / elle est", en: "he is / she is" },
        { fr: "nous sommes", en: "we are" },
        { fr: "vous êtes", en: "you are (तपाईं, or a group)" },
        { fr: "ils sont / elles sont", en: "they are" },
      ],
    },
  ],
  exercises: [
    { id: "name", type: "order", prompt: "Say: “Hello, my name is Asha.”", tiles: ["Asha.", "m’appelle", "suis", "Bonjour,", "je"], answer: ["Bonjour,", "je", "m’appelle", "Asha."], why: "Je m’appelle already means “my name is”, so you don’t need suis." },
    { id: "match-etre", type: "match", prompt: "Match each person with the right form of être.", pairs: [["je", "suis"], ["elle", "est"], ["nous", "sommes"], ["vous", "êtes"]], why: "These forms are irregular, so learn them as pairs." },
    { id: "je-suis", type: "gap", prompt: "“I am an engineer.”", before: "Je ", after: " ingénieur.", accept: ["suis"], why: "Je always goes with suis. No “a” before a job." },
    { id: "student-f", type: "choice", prompt: "A woman says she is a student. What does she say?", options: ["Je suis étudiant.", "Je suis étudiante.", "Je suis une étudiant."], answer: "Je suis étudiante.", why: "The extra e marks a woman, and it makes the final t sound." },
    { id: "hear-etes", type: "listen", prompt: "What do you hear?", audio: "Vous êtes professeur ?", options: ["Vous êtes professeur ?", "Tu es professeur ?", "Elle est professeur ?"], why: "The s of vous joins the next word: vou-zêtes." },
    { id: "nous", type: "gap", prompt: "“We are students.”", before: "Nous ", after: " étudiants.", accept: ["sommes"], why: "Nous sommes. The s on étudiants marks more than one." },
    { id: "ask-name", type: "choice", prompt: "Ask an official for their name.", options: ["Tu t’appelles comment ?", "Je m’appelle comment ?", "Comment vous appelez-vous ?"], answer: "Comment vous appelez-vous ?", why: "An official is a vous, like तपाईं." },
  ],
};

const numbers: Lesson = {
  id: "numbers",
  title: "Numbers",
  summary: "Count to 100, and understand a phone number.",
  notes: [
    {
      title: "Zero to twenty",
      body: ["After sixteen, French simply adds: *dix-sept* is ten-seven, *dix-huit* is ten-eight, *dix-neuf* is ten-nine."],
      words: [
        { fr: "un, deux, trois, quatre, cinq", en: "1, 2, 3, 4, 5" },
        { fr: "six, sept, huit, neuf, dix", en: "6, 7, 8, 9, 10" },
        { fr: "onze, douze, treize, quatorze, quinze", en: "11, 12, 13, 14, 15" },
        { fr: "seize, dix-sept, dix-huit, dix-neuf, vingt", en: "16, 17, 18, 19, 20" },
      ],
    },
    {
      title: "The strange part: 70, 80, 90",
      body: [
        "From 70, French does sums. 70 is sixty-ten, 80 is four twenties, and 90 is four twenties and ten.",
        "Both France and Canada use these. In France, phone numbers are read in pairs, so 78 is heard as one number: *soixante-dix-huit*.",
      ],
      words: [
        { fr: "trente, quarante, cinquante, soixante", en: "30, 40, 50, 60" },
        { fr: "soixante-dix", en: "70 (60 + 10)" },
        { fr: "quatre-vingts", en: "80 (4 × 20)" },
        { fr: "quatre-vingt-dix", en: "90 (4 × 20 + 10)" },
        { fr: "cent", en: "100" },
      ],
    },
  ],
  exercises: [
    { id: "match-small", type: "match", prompt: "Match the numbers.", pairs: [["sept", "7"], ["douze", "12"], ["seize", "16"], ["vingt", "20"]], why: "Watch out for deux (2) and douze (12), and for six (6) and seize (16)." },
    { id: "nineteen", type: "gap", prompt: "Write 19 in words.", before: "", after: "", accept: ["dix-neuf", "dix neuf"], why: "Ten-nine: dix-neuf." },
    { id: "seventy-five", type: "choice", prompt: "Which one is 75?", options: ["soixante-cinq", "soixante-quinze", "quatre-vingt-cinq"], answer: "soixante-quinze", why: "75 is 60 + 15: soixante-quinze." },
    { id: "hear-82", type: "listen", prompt: "Which number do you hear?", audio: "quatre-vingt-deux", options: ["quatre-vingt-douze", "quarante-deux", "quatre-vingt-deux"], why: "Quatre-vingt-deux is 82. Quatre-vingt-douze is 92." },
    { id: "ninety", type: "gap", prompt: "Complete the number 90.", before: "quatre-vingt-", after: "", accept: ["dix"], why: "80 + 10 = 90." },
    { id: "phone", type: "choice", prompt: "You hear “zéro six, soixante-dix-huit”. Which digits do you write?", options: ["06 68", "06 78", "06 60 18"], answer: "06 78", why: "Soixante-dix-huit is one number, 78. Wait for the end before you write." },
    { id: "my-number", type: "order", prompt: "Say: “My number is…”", tiles: ["numéro", "est", "Mon", "le…", "suis"], answer: ["Mon", "numéro", "est", "le…"], why: "French adds le before the number itself." },
  ],
};

const whereFrom: Lesson = {
  id: "where-from",
  title: "Where you’re from",
  summary: "Countries, nationalities and languages.",
  notes: [
    {
      title: "Countries have a gender",
      body: [
        "Most countries ending in e are feminine: *la France*, *l’Inde*. Most others are masculine: *le Népal*, *le Canada*.",
        "That decides the small word for “in” and “from”. Masculine: *au Népal*, *du Népal*. Feminine: *en France*, *de France*.",
      ],
      words: [
        { fr: "Je viens du Népal.", en: "I come from Nepal." },
        { fr: "J’habite en Inde.", en: "I live in India." },
        { fr: "J’habite au Canada.", en: "I live in Canada." },
      ],
    },
    {
      title: "Nationality and language",
      body: [
        "A man is *népalais*, a woman is *népalaise*. You hear the s only in *népalaise*.",
        "The language is *le népali*. Languages, and nationalities used as adjectives, have no capital letter.",
      ],
      words: [
        { fr: "Je suis népalais. / Je suis népalaise.", en: "I am Nepali. (man / woman)" },
        { fr: "Je parle népali et anglais.", en: "I speak Nepali and English." },
        { fr: "Je parle un peu français.", en: "I speak a little French." },
      ],
    },
  ],
  exercises: [
    { id: "from-nepal", type: "gap", prompt: "“I come from Nepal.”", before: "Je viens ", after: " Népal.", accept: ["du"], why: "Le Népal is masculine, and de + le becomes du." },
    { id: "in-canada", type: "choice", prompt: "“I live in Canada.”", options: ["J’habite en Canada.", "J’habite au Canada.", "J’habite à Canada."], answer: "J’habite au Canada.", why: "Le Canada is masculine, so use au." },
    { id: "in-france", type: "gap", prompt: "“I live in France.”", before: "J’habite ", after: " France.", accept: ["en"], why: "La France is feminine, so use en." },
    { id: "match-prep", type: "match", prompt: "Match the French with the English.", pairs: [["au Népal", "in Nepal"], ["du Népal", "from Nepal"], ["en Inde", "in India"], ["d’Inde", "from India"]], why: "Au and en say where you are. Du and de say where you come from." },
    { id: "woman", type: "choice", prompt: "A Nepali woman gives her nationality.", options: ["Je suis népalaise.", "Je suis népalais.", "Je suis népali."], answer: "Je suis népalaise.", why: "Add an e for a woman. Népali is the language." },
    { id: "hear-little", type: "listen", prompt: "What do you hear?", audio: "Je parle un peu français.", options: ["Je parle bien français.", "Je parle un peu français.", "Je ne parle pas français."], why: "Un peu means “a little”. It is a very useful answer for a beginner." },
    { id: "languages", type: "order", prompt: "Say: “I speak Nepali and English.”", tiles: ["anglais.", "Je", "népali", "suis", "parle", "et"], answer: ["Je", "parle", "népali", "et", "anglais."], why: "After parler, you can name languages without le or la." },
  ],
};

const askQuestion: Lesson = {
  id: "ask-question",
  title: "Ask a question",
  summary: "Three ways to ask, from casual to formal.",
  notes: [
    {
      title: "Same question, three styles",
      body: [
        "Casual: raise your voice at the end. Neutral: put *est-ce que* in front. Formal: swap the verb and vous.",
        "*Est-ce que* works a little like के at the start of a Nepali question. It is always safe, in speech and in the TEF.",
      ],
      words: [
        { fr: "Tu parles anglais ?", en: "Do you speak English? (casual)" },
        { fr: "Est-ce que vous parlez anglais ?", en: "Do you speak English? (neutral)" },
        { fr: "Parlez-vous anglais ?", en: "Do you speak English? (formal)" },
      ],
    },
    {
      title: "Question words",
      body: ["Put the question word before est-ce que: *Où est-ce que vous habitez ?*"],
      words: [
        { fr: "où", en: "where" },
        { fr: "quand", en: "when" },
        { fr: "combien", en: "how much, how many" },
        { fr: "pourquoi", en: "why" },
        { fr: "comment", en: "how" },
      ],
    },
  ],
  exercises: [
    { id: "match-words", type: "match", prompt: "Match the question words.", pairs: [["où", "where"], ["quand", "when"], ["pourquoi", "why"], ["combien", "how much"]], why: "Où has an accent. Without it, ou means “or”." },
    { id: "est-ce-que", type: "order", prompt: "Ask, in the neutral style: “Do you live here?”", tiles: ["vous", "ici ?", "Est-ce que", "habitez", "habite"], answer: ["Est-ce que", "vous", "habitez", "ici ?"], why: "After est-ce que, the word order is the same as in a statement." },
    { id: "formal", type: "choice", prompt: "Which one is the most formal?", options: ["Vous parlez français ?", "Est-ce que vous parlez français ?", "Parlez-vous français ?"], answer: "Parlez-vous français ?", why: "Swapping verb and subject is the formal style, common in writing." },
    { id: "where", type: "gap", prompt: "“Where do you live?” Mind the accent.", before: "", after: " est-ce que vous habitez ?", accept: ["où"], strictAccents: true, why: "Où means “where”. Ou, without the accent, means “or”." },
    { id: "hear-when", type: "listen", prompt: "What do you hear?", audio: "Quand est-ce que vous partez ?", options: ["Comment est-ce que vous partez ?", "Pourquoi est-ce que vous partez ?", "Quand est-ce que vous partez ?"], why: "Quand joins est-ce que with a t sound: quan-test-ce que." },
    { id: "answer-why", type: "choice", prompt: "Someone asks: “Pourquoi est-ce que vous apprenez le français ?” Which answer fits?", options: ["À huit heures.", "Pour vivre au Canada.", "Avec un ami."], answer: "Pour vivre au Canada.", why: "Pourquoi asks for a reason. Pour + verb means “in order to”." },
    { id: "how-much", type: "gap", prompt: "“How much is it?”", before: "C’est ", after: " ?", accept: ["combien"], why: "In speech, the question word often goes at the end." },
  ],
};

export const unit1 = [sayHello, introduceYourself, numbers, whereFrom, askQuestion];
