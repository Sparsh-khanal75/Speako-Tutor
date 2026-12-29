import type { Lesson } from "./types";
import familyNotes from "./notes/family";
import timeNotes from "./notes/time";
import routineNotes from "./notes/routine";
import foodNotes from "./notes/food";
import shoppingNotes from "./notes/shopping";

const family: Lesson = {
  id: "family",
  title: "Your family",
  summary: "Talk about relatives and ages with avoir.",
  notes: familyNotes,
  exercises: [
    { id: "my-mother", type: "choice", prompt: "A man says “my mother”.", options: ["mon mère", "ma mère", "mes mère"], answer: "ma mère", why: "Mère is feminine, so ma. The speaker doesn’t matter." },
    { id: "older-brother", type: "choice", prompt: "How do you say दाइ?", options: ["mon petit frère", "mon grand frère", "mon père"], answer: "mon grand frère", why: "Grand frère is an older brother, petit frère a younger one." },
    { id: "age", type: "gap", prompt: "“I am twenty years old.”", before: "J’", after: " vingt ans.", accept: ["ai"], why: "Age uses avoir: J’ai vingt ans." },
    { id: "match-avoir", type: "match", prompt: "Match each person with the right form of avoir.", pairs: [["tu", "as"], ["elle", "a"], ["vous", "avez"], ["ils", "ont"]], why: "Ils ont (they have) and ils sont (they are) differ by one sound." },
    { id: "two-sisters", type: "order", prompt: "Say: “I have two sisters and a brother.”", tiles: ["sœurs", "un", "J’ai", "frère.", "deux", "Je suis", "et"], answer: ["J’ai", "deux", "sœurs", "et", "un", "frère."], why: "J’ai is je + ai. The e drops before a vowel." },
    { id: "hear-ont", type: "listen", prompt: "What do you hear?", audio: "Ils ont trois enfants.", options: ["Ils sont trois enfants.", "Il a trois enfants.", "Ils ont trois enfants."], why: "Ils ont has a z sound in the middle: il-zont. Ils sont has an s sound." },
    { id: "parents", type: "gap", prompt: "“My parents live in Kathmandu.”", before: "", after: " parents habitent à Katmandou.", accept: ["mes"], why: "Mes goes before anything plural. Use à with a city." },
  ],
};

const time: Lesson = {
  id: "time",
  title: "Days and times",
  summary: "Tell the time and talk about your week.",
  notes: timeNotes,
  exercises: [
    { id: "match-days", type: "match", prompt: "Match the days.", pairs: [["mardi", "Tuesday"], ["jeudi", "Thursday"], ["samedi", "Saturday"], ["dimanche", "Sunday"]], why: "Mardi and mercredi are easy to mix up. Mercredi is Wednesday." },
    { id: "half-past", type: "gap", prompt: "साढे आठ: “It’s half past eight.”", before: "Il est huit heures et ", after: ".", accept: ["demie"], why: "Et demie comes after the hour." },
    { id: "quarter-to", type: "choice", prompt: "“Il est neuf heures moins le quart.” What time is it?", options: ["8:45", "9:15", "9:45"], answer: "8:45", silent: true, why: "Moins means minus: nine o’clock minus a quarter, like पौने नौ." },
    { id: "every-monday", type: "choice", prompt: "“I work every Monday.”", options: ["Je travaille lundi.", "Je travaille le lundi.", "Je travaille en lundi."], answer: "Je travaille le lundi.", why: "Le + day means every week." },
    { id: "hear-time", type: "listen", prompt: "What do you hear?", audio: "Il est dix heures et quart.", options: ["Il est six heures et quart.", "Il est dix heures et demie.", "Il est dix heures et quart."], why: "Dix and six rhyme, so listen to the first sound." },
    { id: "24h", type: "choice", prompt: "The train leaves at “dix-sept heures trente”. When is that?", options: ["7:30 pm", "5:30 pm", "6:30 pm"], answer: "5:30 pm", silent: true, why: "17:30 is 5:30 pm. Take away twelve." },
    { id: "course", type: "order", prompt: "Say: “The class starts at nine o’clock.”", tiles: ["heures.", "commence", "à", "Le", "neuf", "cours", "est"], answer: ["Le", "cours", "commence", "à", "neuf", "heures."], why: "À + time says when something happens." },
  ],
};

const routine: Lesson = {
  id: "routine",
  title: "Your day",
  summary: "Everyday verbs, and how to say not.",
  notes: routineNotes,
  exercises: [
    { id: "nous", type: "gap", prompt: "“We work in Montreal.” (travailler)", before: "Nous ", after: " à Montréal.", accept: ["travaillons"], why: "Nous always takes -ons." },
    { id: "match-er", type: "match", prompt: "Match each person with a form of parler.", pairs: [["je", "parle"], ["nous", "parlons"], ["vous", "parlez"], ["ils", "parlent"]], why: "Parle and parlent sound the same." },
    { id: "negative", type: "order", prompt: "Say: “I don’t work today.”", tiles: ["pas", "travaille", "aujourd’hui.", "ne", "Je", "non"], answer: ["Je", "ne", "travaille", "pas", "aujourd’hui."], why: "Ne and pas go on each side of the verb." },
    { id: "n-apostrophe", type: "choice", prompt: "“I don’t live here.”", options: ["Je n’habite pas ici.", "Je ne habite pas ici.", "Je habite ne pas ici."], answer: "Je n’habite pas ici.", why: "The h in habiter is silent, so ne becomes n’." },
    { id: "vous", type: "gap", prompt: "“What time do you start?” (commencer)", before: "À quelle heure est-ce que vous ", after: " ?", accept: ["commencez"], why: "Vous takes -ez." },
    { id: "hear-get-up", type: "listen", prompt: "What do you hear?", audio: "Je me lève à sept heures.", options: ["Je me lève à six heures.", "Je me lève à sept heures.", "Je me lave à sept heures."], why: "Je me lève is “I get up”. Je me lave is “I wash”." },
    { id: "they", type: "choice", prompt: "“They work at night.”", options: ["Ils travaille la nuit.", "Ils travaillent la nuit.", "Ils travaillons la nuit."], answer: "Ils travaillent la nuit.", why: "Ils takes -ent in writing, though you don’t hear it." },
  ],
};

const food: Lesson = {
  id: "food",
  title: "At the café",
  summary: "Order politely, and say what you don’t eat.",
  notes: foodNotes,
  exercises: [
    { id: "order-tea", type: "order", prompt: "Order: “I’d like a tea, please.”", tiles: ["thé,", "voudrais", "plaît.", "un", "Je", "s’il vous", "veux"], answer: ["Je", "voudrais", "un", "thé,", "s’il vous", "plaît."], why: "Voudrais is the polite form." },
    { id: "match-some", type: "match", prompt: "Match the food with its meaning.", pairs: [["du riz", "rice"], ["de l’eau", "water"], ["des légumes", "vegetables"], ["de la viande", "meat"]], why: "Learn each food together with its small word." },
    { id: "no-meat", type: "gap", prompt: "“I don’t eat meat.”", before: "Je ne mange pas ", after: " viande.", accept: ["de"], why: "After pas, du, de la and des all become de." },
    { id: "bread", type: "choice", prompt: "“I’m buying bread.”", options: ["J’achète pain.", "J’achète de la pain.", "J’achète du pain."], answer: "J’achète du pain.", why: "Le pain is masculine, so du pain. You can’t leave it out." },
    { id: "hear-bill", type: "listen", prompt: "What do you hear?", audio: "L’addition, s’il vous plaît.", options: ["Un café, s’il vous plaît.", "L’addition, s’il vous plaît.", "La carte, s’il vous plaît."], why: "L’addition is the bill. La carte is the menu." },
    { id: "anything-else", type: "choice", prompt: "The baker asks: “Et avec ça ?” You want nothing more.", options: ["Bonjour, madame.", "C’est tout, merci.", "Je voudrais du pain."], answer: "C’est tout, merci.", why: "C’est tout means “that’s all”." },
    { id: "water", type: "gap", prompt: "“I drink water.”", before: "Je bois de ", after: ".", accept: ["l’eau", "l eau"], why: "Before a vowel, use de l’ for both genders." },
  ],
};

const shopping: Lesson = {
  id: "shopping",
  title: "Shopping",
  summary: "Ask prices, and describe what you want.",
  notes: shoppingNotes,
  exercises: [
    { id: "price", type: "order", prompt: "Ask: “How much does this bag cost?”", tiles: ["sac ?", "coûte", "Combien", "cette", "ce"], answer: ["Combien", "coûte", "ce", "sac ?"], why: "Sac is masculine, so ce sac." },
    { id: "match-this", type: "match", prompt: "Match the French with the English.", pairs: [["ce sac", "this bag"], ["cette veste", "this jacket"], ["cet ordinateur", "this computer"], ["ces chaussures", "these shoes"]], why: "Cet and cette sound the same." },
    { id: "colour", type: "choice", prompt: "“a black jacket”", options: ["une noire veste", "une veste noir", "une veste noire"], answer: "une veste noire", why: "The colour comes after, and takes an e because veste is feminine." },
    { id: "small", type: "gap", prompt: "“a small bag”", before: "un ", after: " sac", accept: ["petit"], why: "Petit goes before the noun. Sac is masculine, so no e." },
    { id: "hear-price", type: "listen", prompt: "What do you hear?", audio: "Ça coûte quinze dollars.", options: ["Ça coûte cinq dollars.", "Ça coûte cinquante dollars.", "Ça coûte quinze dollars."], why: "Cinq is 5, quinze is 15 and cinquante is 50." },
    { id: "expensive", type: "gap", prompt: "“It’s too expensive.”", before: "C’est trop ", after: ".", accept: ["cher"], why: "Trop means “too much”, très means “very”." },
    { id: "take-it", type: "choice", prompt: "You decide to buy the bag. What do you say?", options: ["Je vais prendre celui-ci.", "C’est trop cher.", "C’est combien ?"], answer: "Je vais prendre celui-ci.", why: "Celui-ci stands for a masculine thing. For a jacket, say celle-ci." },
  ],
};

export const unit2 = [family, time, routine, food, shopping];
