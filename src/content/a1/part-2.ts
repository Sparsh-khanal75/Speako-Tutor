import type { Lesson } from "../types";
import myThisWhichNotes from "../notes/my-this-which";
import goingPlacesNotes from "../notes/going-places";
import doAndPlayNotes from "../notes/do-and-play";
import erVerbsNotes from "../notes/er-verbs";
import howAndHowMuchNotes from "../notes/how-and-how-much";
import verbFamiliesNotes from "../notes/verb-families";
import myDayNotes from "../notes/my-day";

export const pointing: Lesson = {
  id: "my-this-which",
  title: "My, this and which",
  summary: "Say whose it is, point to it, and ask which one.",
  notes: myThisWhichNotes,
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
  notes: goingPlacesNotes,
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
  notes: doAndPlayNotes,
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
  notes: erVerbsNotes,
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
  notes: howAndHowMuchNotes,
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
  notes: verbFamiliesNotes,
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
  notes: myDayNotes,
  exercises: [
    { id: "she-gets-up", type: "gap", prompt: "“She gets up.”", before: "Elle ", after: " lève.", accept: ["se"], why: "Il and elle take se." },
    { id: "must-sleep", type: "choice", prompt: "“I have to sleep.”", options: ["Je dois dors.", "Je dois dormir.", "Je dormir dois."], answer: "Je dois dormir.", why: "After dois, use the full form." },
    { id: "not-early", type: "order", prompt: "Say: “I don’t get up early.”", tiles: ["pas", "tôt.", "me lève", "Je", "ne"], answer: ["Je", "ne", "me lève", "pas", "tôt."], why: "Ne comes before me." },
    { id: "day", type: "match", prompt: "Match the day.", pairs: [["Je me réveille.", "I wake up."], ["Je m’habille.", "I get dressed."], ["Je me douche.", "I shower."], ["Je me couche.", "I go to bed."]], why: "All of them have me, or m’ before a vowel sound." },
    { id: "hear-modal", type: "listen", prompt: "What do you hear?", audio: "Elle veut dormir.", options: ["Elle peut dormir.", "Elle veut dormir.", "Elle doit dormir."], why: "Veut is wants. Peut is can." },
  ],
};
