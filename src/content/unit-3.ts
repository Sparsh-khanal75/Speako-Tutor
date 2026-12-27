import type { Lesson } from "./types";

const directions: Lesson = {
  id: "directions",
  title: "Find your way",
  summary: "Ask for directions and follow them.",
  notes: [
    {
      title: "Left, right, straight on",
      body: ["Listen for the t: *à droite* is “on the right”, but *tout droit* is “straight on”, with a silent t at the end."],
      words: [
        { fr: "à gauche", en: "on the left" },
        { fr: "à droite", en: "on the right" },
        { fr: "tout droit", en: "straight on" },
        { fr: "près de, loin de", en: "near, far from" },
        { fr: "Tournez à gauche.", en: "Turn left." },
      ],
    },
    {
      title: "Aller, to go",
      body: ["À + le becomes au: *Je vais au marché.* À la and à l’ stay as they are: *à la gare*, *à l’hôpital*."],
      words: [
        { fr: "je vais", en: "I go" },
        { fr: "tu vas", en: "you go (तिमी)" },
        { fr: "il va / elle va", en: "he goes / she goes" },
        { fr: "nous allons", en: "we go" },
        { fr: "vous allez", en: "you go (तपाईं)" },
        { fr: "ils vont / elles vont", en: "they go" },
      ],
    },
  ],
  exercises: [
    { id: "match-dir", type: "match", prompt: "Match the directions.", pairs: [["à gauche", "on the left"], ["à droite", "on the right"], ["tout droit", "straight on"], ["près d’ici", "near here"]], why: "Droite with an e is “right”. Droit is “straight”." },
    { id: "where-station", type: "order", prompt: "Ask politely: “Excuse me, where is the station?”", tiles: ["est", "Excusez-moi,", "gare ?", "où", "la", "va"], answer: ["Excusez-moi,", "où", "est", "la", "gare ?"], why: "Start with Excusez-moi or Pardon before asking a stranger." },
    { id: "to-market", type: "gap", prompt: "“I’m going to the market.”", before: "Je vais ", after: " marché.", accept: ["au"], why: "Le marché is masculine: à + le = au." },
    { id: "vont", type: "gap", prompt: "“They are going to the hospital.” (aller)", before: "Ils ", after: " à l’hôpital.", accept: ["vont"], why: "Ils vont. L’hôpital starts with a vowel sound, so à l’." },
    { id: "hear-straight", type: "listen", prompt: "What do you hear?", audio: "Allez tout droit.", options: ["Allez à droite.", "Allez tout droit.", "Allez à gauche."], why: "Droit ends in a “wa” sound. In droite you hear the t." },
    { id: "far", type: "choice", prompt: "You ask if it’s far. The answer is “Non, c’est à cinq minutes à pied.” What does it mean?", options: ["It’s five minutes by car.", "It’s five kilometres away.", "It’s five minutes on foot."], answer: "It’s five minutes on foot.", why: "À pied is “on foot”. En voiture is “by car”." },
    { id: "near-bank", type: "choice", prompt: "“near the bank”", options: ["près la banque", "près de la banque", "près du banque"], answer: "près de la banque", why: "Près is always followed by de. La banque is feminine, so de la." },
  ],
};

const flat: Lesson = {
  id: "find-a-flat",
  title: "Rent a flat",
  summary: "Read an advert and ask about it, as in the TEF.",
  notes: [
    {
      title: "Reading an advert",
      body: ["*Il y a* means both “there is” and “there are”. It never changes."],
      words: [
        { fr: "un appartement meublé", en: "a furnished flat" },
        { fr: "une chambre", en: "a bedroom" },
        { fr: "une cuisine", en: "a kitchen" },
        { fr: "le loyer", en: "the rent" },
        { fr: "Il y a deux chambres.", en: "There are two bedrooms." },
      ],
    },
    {
      title: "Asking about it",
      body: [
        "One TEF speaking task is a phone call: you see an advert and ask questions about it. These questions work for many adverts.",
        "“Which” or “what” before a noun is quel, and it agrees: *quel loyer*, *quelle adresse*.",
      ],
      words: [
        { fr: "Je vous appelle au sujet de l’annonce.", en: "I’m calling about the advert." },
        { fr: "Est-ce que l’appartement est encore disponible ?", en: "Is the flat still available?" },
        { fr: "Quel est le loyer ?", en: "What is the rent?" },
        { fr: "Est-ce que le chauffage est compris ?", en: "Is heating included?" },
      ],
    },
  ],
  exercises: [
    { id: "match-flat", type: "match", prompt: "Match the words from an advert.", pairs: [["le loyer", "the rent"], ["une chambre", "a bedroom"], ["meublé", "furnished"], ["le chauffage", "heating"]], why: "Chambre looks like “chamber”: it is a room for sleeping, not just any room." },
    { id: "there-are", type: "gap", prompt: "“There are two bedrooms.”", before: "Il y ", after: " deux chambres.", accept: ["a"], strictAccents: true, why: "Il y a stays the same for one or many. This a has no accent." },
    { id: "available", type: "order", prompt: "Ask: “Is the flat still available?”", tiles: ["disponible ?", "l’appartement", "encore", "Est-ce que", "il y a", "est"], answer: ["Est-ce que", "l’appartement", "est", "encore", "disponible ?"], why: "Encore means “still” here. Ask this first." },
    { id: "what-rent", type: "choice", prompt: "Ask what the rent is.", options: ["Quelle est le loyer ?", "Quel est le loyer ?", "Qui est le loyer ?"], answer: "Quel est le loyer ?", why: "Loyer is masculine, so quel." },
    { id: "address", type: "gap", prompt: "“What is the address?”", before: "", after: " est l’adresse ?", accept: ["quelle"], why: "Adresse is feminine, so quelle. It sounds the same as quel." },
    { id: "hear-included", type: "listen", prompt: "What do you hear?", audio: "Le chauffage est compris.", options: ["Le chauffage n’est pas compris.", "Le loyer est compris.", "Le chauffage est compris."], why: "Compris means “included” here. It can also mean “understood”." },
    { id: "start-call", type: "choice", prompt: "How do you start the phone call?", options: ["Bonjour, je vous appelle au sujet de l’annonce.", "Salut, c’est combien ?", "Au revoir, merci de votre aide."], answer: "Bonjour, je vous appelle au sujet de l’annonce.", why: "Greet, then say why you are calling. Use vous throughout." },
  ],
};

const appointment: Lesson = {
  id: "appointment",
  title: "Make an appointment",
  summary: "Phone a clinic or an office and agree a time.",
  notes: [
    {
      title: "On the phone",
      body: ["*Allô* is only for answering or checking the line. To greet someone, still say *bonjour*."],
      words: [
        { fr: "Je voudrais prendre rendez-vous.", en: "I’d like to make an appointment." },
        { fr: "Vous êtes libre mardi ?", en: "Are you free on Tuesday?" },
        { fr: "Ça me convient.", en: "That suits me." },
        { fr: "Pouvez-vous répéter, s’il vous plaît ?", en: "Can you repeat that, please?" },
      ],
    },
    {
      title: "Can, and dates",
      body: [
        "*Pouvoir*, “can”, is followed by a verb in its basic form: *Je peux venir.*",
        "Dates use le and a plain number: *le trois mai*. Only the first is different: *le premier mai*.",
      ],
      words: [
        { fr: "je peux, tu peux", en: "I can, you can" },
        { fr: "il peut / elle peut", en: "he can / she can" },
        { fr: "nous pouvons, vous pouvez", en: "we can, you can" },
        { fr: "ils peuvent", en: "they can" },
      ],
    },
  ],
  exercises: [
    { id: "book", type: "order", prompt: "Say: “I’d like to make an appointment.”", tiles: ["rendez-vous.", "Je", "faire", "prendre", "voudrais"], answer: ["Je", "voudrais", "prendre", "rendez-vous."], why: "French “takes” an appointment: prendre rendez-vous." },
    { id: "can", type: "gap", prompt: "“I can come on Thursday.”", before: "Je ", after: " venir jeudi.", accept: ["peux"], why: "Je peux + basic verb. No small word between them." },
    { id: "match-can", type: "match", prompt: "Match each person with the right form of pouvoir.", pairs: [["je", "peux"], ["elle", "peut"], ["nous", "pouvons"], ["vous", "pouvez"]], why: "Peux and peut sound the same." },
    { id: "repeat", type: "choice", prompt: "You didn’t catch the time. What do you say?", options: ["Ça me convient.", "Pouvez-vous répéter, s’il vous plaît ?", "Je suis libre."], answer: "Pouvez-vous répéter, s’il vous plaît ?", why: "Asking someone to repeat is normal, and useful in a speaking exam too." },
    { id: "date", type: "choice", prompt: "“on the 1st of July”", options: ["le un juillet", "le premier juillet", "au premier juillet"], answer: "le premier juillet", why: "Only the 1st uses premier. Then it’s le deux, le trois…" },
    { id: "hear-appointment", type: "listen", prompt: "What do you hear?", audio: "Vous pouvez venir mardi à quatorze heures ?", options: ["Vous pouvez venir mardi à quatre heures ?", "Vous pouvez venir mercredi à quatorze heures ?", "Vous pouvez venir mardi à quatorze heures ?"], why: "Quatorze heures is 2 pm, quatre heures is 4 o’clock." },
    { id: "suits", type: "gap", prompt: "“Yes, that suits me.”", before: "Oui, ça me ", after: ".", accept: ["convient"], why: "Ça me convient is polite. With friends, ça me va also works." },
  ],
};

const yesterday: Lesson = {
  id: "yesterday",
  title: "What you did",
  summary: "Talk about the past with the passé composé.",
  notes: [
    {
      title: "Have + done",
      body: [
        "The everyday past has two parts: avoir, then a past form. *J’ai travaillé* means both “I worked” and “I have worked”.",
        "For -er verbs, change -er to -é. The accent matters: *je mange* is “I eat”, *j’ai mangé* is “I ate”.",
      ],
      words: [
        { fr: "J’ai travaillé hier.", en: "I worked yesterday." },
        { fr: "J’ai fini.", en: "I have finished." },
        { fr: "J’ai fait mes devoirs.", en: "I did my homework." },
        { fr: "J’ai vu un film.", en: "I saw a film." },
        { fr: "J’ai pris le bus.", en: "I took the bus." },
      ],
    },
    {
      title: "Went, came, left: use être",
      body: [
        "A small group of verbs, mostly about coming and going, uses être. The past form then agrees with the person.",
        "For “not”, wrap the first part: *Je n’ai pas travaillé.*",
      ],
      words: [
        { fr: "Je suis allé. / Je suis allée.", en: "I went. (man / woman)" },
        { fr: "Elle est arrivée.", en: "She arrived." },
        { fr: "Ils sont partis.", en: "They left." },
      ],
    },
  ],
  exercises: [
    { id: "ate", type: "gap", prompt: "“I ate at noon.” (manger) Mind the accent.", before: "J’ai ", after: " à midi.", accept: ["mangé"], strictAccents: true, why: "Manger becomes mangé. Without the accent it is the present." },
    { id: "match-past", type: "match", prompt: "Match the past forms.", pairs: [["j’ai fait", "I did"], ["j’ai vu", "I saw"], ["j’ai pris", "I took"], ["j’ai fini", "I finished"]], why: "Fait, vu and pris are irregular, so learn them early." },
    { id: "went", type: "choice", prompt: "A woman says: “I went to the market.”", options: ["J’ai allé au marché.", "Je suis allée au marché.", "Je suis allé au marché."], answer: "Je suis allée au marché.", why: "Aller uses être, and a woman adds an e." },
    { id: "not-worked", type: "order", prompt: "Say: “I didn’t work yesterday.”", tiles: ["pas", "Je", "travaillé", "n’ai", "hier.", "suis"], answer: ["Je", "n’ai", "pas", "travaillé", "hier."], why: "N’ … pas goes around ai, not around travaillé." },
    { id: "hear-past", type: "listen", prompt: "Which one is in the past? Listen and choose what you hear.", audio: "J’ai regardé la télé.", options: ["Je regarde la télé.", "J’ai regardé la télé.", "Je vais regarder la télé."], why: "Listen for j’ai at the start and the é at the end." },
    { id: "they-left", type: "gap", prompt: "“They left at eight.”", before: "Ils ", after: " partis à huit heures.", accept: ["sont"], why: "Partir uses être: ils sont partis." },
    { id: "bus", type: "choice", prompt: "“I took the bus.”", options: ["Je prends le bus.", "Je suis pris le bus.", "J’ai pris le bus."], answer: "J’ai pris le bus.", why: "Prendre uses avoir, and its past form is pris." },
  ],
};

const plans: Lesson = {
  id: "plans",
  title: "Your plans",
  summary: "Say what you are going to do, and why.",
  notes: [
    {
      title: "Going to",
      body: [
        "This works just as in English: *je vais* + a verb in its basic form. *Je vais étudier* is “I’m going to study”.",
        "For “not”, wrap vais: *Je ne vais pas travailler.*",
      ],
      words: [
        { fr: "demain", en: "tomorrow" },
        { fr: "la semaine prochaine", en: "next week" },
        { fr: "l’année prochaine", en: "next year" },
        { fr: "Je vais étudier au Canada.", en: "I’m going to study in Canada." },
      ],
    },
    {
      title: "A false friend for exam day",
      body: [
        "*Passer un examen* means to take an exam, not to pass it. To pass is *réussir*.",
        "Give your reasons with *parce que* (because) and *pour* (in order to).",
      ],
      words: [
        { fr: "Je vais passer le TEF.", en: "I’m going to take the TEF." },
        { fr: "Je vais réussir.", en: "I’m going to pass." },
        { fr: "parce que je veux travailler", en: "because I want to work" },
        { fr: "pour travailler", en: "in order to work" },
      ],
    },
  ],
  exercises: [
    { id: "false-friend", type: "choice", prompt: "“J’ai passé le TEF hier.” What does it mean?", options: ["I passed the TEF yesterday.", "I took the TEF yesterday.", "I failed the TEF yesterday."], answer: "I took the TEF yesterday.", why: "Passer is only to take the exam. “I passed” is J’ai réussi." },
    { id: "going-to", type: "gap", prompt: "“I’m going to work tomorrow.” (travailler)", before: "Je vais ", after: " demain.", accept: ["travailler"], why: "After vais, the verb stays in its basic form." },
    { id: "match-when", type: "match", prompt: "Match the time words.", pairs: [["hier", "yesterday"], ["aujourd’hui", "today"], ["demain", "tomorrow"], ["la semaine prochaine", "next week"]], why: "Prochain means next. It takes an e with semaine." },
    { id: "study-canada", type: "order", prompt: "Say: “We are going to study in Canada.”", tiles: ["Canada.", "étudier", "Nous", "au", "étudions", "allons"], answer: ["Nous", "allons", "étudier", "au", "Canada."], why: "Nous allons + étudier. Only aller changes." },
    { id: "not-going", type: "choice", prompt: "“I’m not going to come.”", options: ["Je vais ne venir pas.", "Je ne vais pas venir.", "Je ne vais venir pas."], answer: "Je ne vais pas venir.", why: "Ne … pas wraps the verb that changes: vais." },
    { id: "hear-reason", type: "listen", prompt: "What do you hear?", audio: "J’apprends le français pour travailler au Canada.", options: ["J’apprends le français pour étudier au Canada.", "J’apprends l’anglais pour travailler au Canada.", "J’apprends le français pour travailler au Canada."], why: "Pour + basic verb gives your purpose." },
    { id: "because", type: "gap", prompt: "“…because I like French.”", before: "J’étudie ", after: " que j’aime le français.", accept: ["parce"], why: "Parce que means “because”. Before a vowel it becomes parce qu’." },
  ],
};

export const unit3 = [directions, flat, appointment, yesterday, plans];
