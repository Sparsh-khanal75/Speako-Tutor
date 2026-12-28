import type { Lesson } from "../types";
import justNowAndSoonNotes from "../notes/just-now-and-soon";
import whatYouDidNotes from "../notes/what-you-did";
import accentsAndJoinsNotes from "../notes/accents-and-joins";
import peopleAndJobsNotes from "../notes/people-and-jobs";
import aboutMeNotes from "../notes/about-me";

export const soon: Lesson = {
  id: "just-now-and-soon",
  title: "Just now, soon and later",
  summary: "Move any action back or forward in time.",
  notes: justNowAndSoonNotes,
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
  notes: whatYouDidNotes,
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
  notes: accentsAndJoinsNotes,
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
  notes: peopleAndJobsNotes,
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
  notes: aboutMeNotes,
  exercises: [
    { id: "nepali-woman", type: "gap", prompt: "A woman from Nepal", before: "Elle est ", after: ".", accept: ["népalaise"], why: "-ais becomes -aise." },
    { id: "by-bus", type: "choice", prompt: "“I go by bus.”", options: ["Je vais à bus.", "Je vais en bus.", "Je vais au bus."], answer: "Je vais en bus.", why: "You sit inside a bus: en." },
    { id: "on-foot", type: "gap", prompt: "“I go on foot.”", before: "Je vais ", after: " pied.", accept: ["à"], why: "Not inside anything: à." },
    { id: "questions", type: "match", prompt: "Match the questions.", pairs: [["Tu viens d’où ?", "Where do you come from?"], ["Tu fais quoi dans la vie ?", "What do you do?"], ["Tu as quel âge ?", "How old are you?"], ["Tu habites où ?", "Where do you live?"]], why: "In friendly speech, the question word can go last." },
    { id: "weekend", type: "order", prompt: "Say: “At the weekend, I go hiking.”", tiles: ["je fais", "Le week-end,", "randonnée.", "de la", "je joue"], answer: ["Le week-end,", "je fais", "de la", "randonnée."], why: "Hiking takes faire." },
    { id: "hear-me", type: "listen", prompt: "What do you hear?", audio: "Je viens du Népal.", options: ["J’habite au Népal.", "Je viens du Népal.", "Je vais au Népal."], why: "Viens du means come from." },
  ],
};
