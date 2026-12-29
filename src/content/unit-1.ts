import type { Lesson } from "./types";
import { sayHello } from "./say-hello";
import introduceYourselfNotes from "./notes/introduce-yourself";
import numbersNotes from "./notes/numbers";
import whereFromNotes from "./notes/where-from";
import askQuestionNotes from "./notes/ask-question";

const introduceYourself: Lesson = {
  id: "introduce-yourself",
  title: "Introduce yourself",
  summary: "Your name, your job, and the verb être.",
  notes: introduceYourselfNotes,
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
  notes: numbersNotes,
  exercises: [
    { id: "match-small", type: "match", prompt: "Match the numbers.", pairs: [["sept", "7"], ["douze", "12"], ["seize", "16"], ["vingt", "20"]], why: "Watch out for deux (2) and douze (12), and for six (6) and seize (16)." },
    { id: "nineteen", type: "gap", prompt: "Write 19 in words.", before: "", after: "", accept: ["dix-neuf", "dix neuf"], why: "Ten-nine: dix-neuf." },
    { id: "seventy-five", type: "choice", prompt: "Which one is 75?", options: ["soixante-cinq", "soixante-quinze", "quatre-vingt-cinq"], answer: "soixante-quinze", why: "75 is 60 + 15: soixante-quinze." },
    { id: "hear-82", type: "listen", prompt: "Which number do you hear?", audio: "quatre-vingt-deux", options: ["quatre-vingt-douze", "quarante-deux", "quatre-vingt-deux"], why: "Quatre-vingt-deux is 82. Quatre-vingt-douze is 92." },
    { id: "ninety", type: "gap", prompt: "Complete the number 90.", before: "quatre-vingt-", after: "", accept: ["dix"], why: "80 + 10 = 90." },
    { id: "phone", type: "choice", prompt: "You hear “zéro six, soixante-dix-huit”. Which digits do you write?", options: ["06 68", "06 78", "06 60 18"], answer: "06 78", silent: true, why: "Soixante-dix-huit is one number, 78. Wait for the end before you write." },
    { id: "my-number", type: "order", prompt: "Say: “My number is…”", tiles: ["numéro", "est", "Mon", "le…", "suis"], answer: ["Mon", "numéro", "est", "le…"], why: "French adds le before the number itself." },
  ],
};

const whereFrom: Lesson = {
  id: "where-from",
  title: "Where you’re from",
  summary: "Countries, nationalities and languages.",
  notes: whereFromNotes,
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
  notes: askQuestionNotes,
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
