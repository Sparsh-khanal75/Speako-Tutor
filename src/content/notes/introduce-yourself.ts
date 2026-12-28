import { check, choose, list, mistakes, note, pattern, steps, table, text, tip, verb } from "../kit";

const notes = [
  note("Your name", [
    "*Je m’appelle* means “I call myself”. It is the normal way to give your name. The e at the end is silent: “zhuh mah-pel”.",
    "To ask politely, say *Comment vous appelez-vous ?* With someone your age, say *Tu t’appelles comment ?*",
  ],
    list(["Je m’appelle Asha.", "My name is Asha."], ["Moi, c’est Asha.", "I’m Asha. (relaxed)"], ["Asha, c’est mon prénom.", "Asha is my first name."], ["Mon nom de famille est Rai.", "My family name is Rai."], ["Ça s’écrit R, A, I.", "It’s spelled R, A, I."]),
    table("b:tu | c:vous", ["Tu t’appelles comment ? | Vous vous appelez comment ?", "What’s your name?"], ["Quel est ton prénom ? | Quel est votre prénom ?", "What’s your first name?"]),
    text("Then say that you are pleased to meet. The two spellings sound the same."),
    list(["Enchanté. / Enchantée.", "Pleased to meet you. (man / woman speaking)"])),
  note("Être, to be", [
    "*Être* is the most useful verb in French. The s at the end of suis and es is silent.",
    "You need it for your name, your job, your nationality, how you feel and where you are.",
  ],
    verb("to be", "je [suis]", "tu [es]", "il [est]", "nous [sommes]", "vous [êtes]", "ils [sont]"),
    tip("*Tu* is तिमी, and *vous* is तपाईं or a group. *Elle* takes the same form as il.")),
  note("Your job", "Jobs take no “a”: *Je suis étudiant*, not “Je suis un étudiant”. A woman says *étudiante*, much as Nepali has राम्रो and राम्री.",
    pattern([["Je suis", "I am", "v"], ["ingénieur", "job, no “a”", "b"]], ["Je suis ingénieur.", "I’m an engineer."], ["Je suis infirmière.", "I’m a nurse. (woman)"], ["Je suis cuisinier.", "I’m a cook. (man)"]),
    table("m:a man | f:a woman", ["étudiant | étudiante", "student"], ["infirmier | infirmière", "nurse"], ["serveur | serveuse", "waiter, waitress"], ["comptable | comptable", "accountant"], ["informaticien | informaticienne", "IT specialist"]),
    list(["Je travaille dans une banque.", "I work in a bank."], ["Je travaille comme serveur.", "I work as a waiter."], ["J’étudie l’informatique.", "I study computer science."], ["Je suis en deuxième année.", "I’m in my second year."], ["Je suis entre deux emplois.", "I’m between jobs."])),
  note("Your family situation", "Forms and interviews often ask this. Add e if you are a woman.",
    list(["Je suis célibataire.", "I’m single."], ["Je suis marié. / Je suis mariée.", "I’m married. (man / woman)"], ["J’ai deux enfants.", "I have two children."], ["Je n’ai pas d’enfants.", "I have no children."], ["J’habite avec mes parents.", "I live with my parents."], ["Je vis seul. / Je vis seule.", "I live alone. (man / woman)"])),
  note("Say that something is not true", "You learned *ne … pas* in Unit 1. In an introduction it saves you from wrong guesses.",
    list(["Je ne suis pas étudiant.", "I’m not a student."], ["Je ne suis pas indien, je suis népalais.", "I’m not Indian, I’m Nepali."], ["Je ne suis pas d’ici.", "I’m not from here."], ["Je ne parle pas très bien.", "I don’t speak very well."])),
  note("Build a longer introduction", "Do not stop after your name. Use three small tricks to make it flow.",
    choose("Three ways to join", ["add: et, aussi", "Je suis étudiante [et] je travaille le soir.", "I’m a student and I work in the evening.", "a"], ["contrast: mais", "Je suis népalais, [mais] j’habite à Paris.", "I’m Nepali, but I live in Paris.", "b"], ["reason: parce que", "J’apprends le français [parce que] je veux travailler au Canada.", "I’m learning French because I want to work in Canada.", "c"])),
  note("Fill in a form", "At a school, a bank or a clinic you will get a form. The words are short and formal, so learn to recognise them.",
    list(["nom", "surname"], ["prénom", "first name"], ["date de naissance", "date of birth"], ["lieu de naissance", "place of birth"], ["nationalité", "nationality"], ["adresse", "address"], ["code postal", "postcode"], ["ville", "town or city"], ["numéro de téléphone", "phone number"], ["adresse e-mail", "email address"], ["situation familiale", "marital status"], ["profession", "occupation"], ["signature", "signature"]),
    tip("In France a woman may see *nom de naissance* (name at birth) and *nom d’usage* (the name she uses).")),
  note("At reception: a model", "Read both roles.",
    list(["Bonjour, je peux vous aider ?", "Hello, can I help you?"], ["Bonjour, j’ai un rendez-vous avec madame Leroy.", "Hello, I have an appointment with Mrs Leroy."], ["Vous êtes monsieur … ?", "You are Mr …?"], ["Je suis Nabin Gurung.", "I’m Nabin Gurung."], ["Ça s’écrit comment ?", "How is that spelled?"], ["G, U, R, U, N, G.", "G, U, R, U, N, G."], ["Merci. Asseyez-vous, je vous en prie.", "Thank you. Please take a seat."])),
  note("In the TEF", "In the speaking part you talk with an examiner. A calm, clear greeting shows control from the first second. Use *vous* and full sentences.",
    steps("Greet: *Bonjour, monsieur* or *Bonjour, madame*.", "Give your name slowly.", "If they speak fast, say *Pouvez-vous répéter, s’il vous plaît ?*", "At the end: *Merci, au revoir.*")),
  note("Common mistakes", "",
    mistakes(
      ["Je m’appelle est Asha.", "Je m’appelle Asha.", "The verb is already there. No *est*."],
      ["Je suis une étudiante en Paris.", "Je suis étudiante à Paris.", "No article for the job, and *à* for the city."],
      ["Je suis marié avec deux enfants.", "Je suis marié et j’ai deux enfants.", "The first one says that your wife is two children!"],
      ["Mon travail est ingénieur.", "Je suis ingénieur.", "Say what you are."],
    )),
  note("Check yourself", "",
    check(
      ["Say your name and spell it.", "*Je m’appelle …, ça s’écrit …*"],
      ["A woman is a nurse. What does she say?", "*Je suis infirmière.*"],
      ["What goes in the box “prénom”?", "Your first name."],
      ["Say “We are not students”.", "*Nous ne sommes pas étudiants.*"],
      ["Join: “J’habite à Lyon. Je travaille à Paris.”", "*J’habite à Lyon, mais je travaille à Paris.*"],
    )),
];

export default notes;
