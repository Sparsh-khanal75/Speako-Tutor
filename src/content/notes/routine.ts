import { check, choose, line, list, mistakes, note, table, tip, verb } from "../kit";

const notes = [
  note("One pattern, thousands of verbs", [
    "Most French verbs end in -er and change like *travailler*, to work.",
    "Four of the six forms sound the same: travaille, travailles, travaille and travaillent. You see the difference in writing, not in speech.",
  ],
    verb("to work", "je travaill[e]", "tu travaill[es]", "il travaill[e]", "nous travaill[ons]", "vous travaill[ez]", "ils travaill[ent]"),
    tip("Say the ending “-aille” like “eye”: “trah-vye”.")),
  note("Not: ne … pas", [
    "“Not” has two parts that wrap the verb: *Je ne travaille pas.* Before a vowel, ne becomes n’.",
    "In speech many people drop the ne. Keep it in the exam.",
  ],
    table("written | what you often hear", ["Je ne sais pas. | Je sais pas.", "I don’t know."], ["Ce n’est pas grave. | C’est pas grave.", "It doesn’t matter."]),
    list(["Je me lève à six heures.", "I get up at six."], ["Je ne travaille pas le samedi.", "I don’t work on Saturdays."], ["Je n’aime pas le café.", "I don’t like coffee."])),
  note("Your morning", "You know the mirror verbs from Unit 3. Here is a real morning, step by step.",
    line(["Je me réveille.", "6:30"], ["Je me lève.", "6:40"], ["Je prends une douche.", "6:45"], ["Je prends mon petit-déjeuner.", "7:10"], ["Je pars.", "7:45"]),
    list(["Mon réveil sonne à six heures et demie.", "My alarm rings at half past six."], ["Je fais du thé.", "I make tea."], ["Je me brosse les dents.", "I brush my teeth."], ["Je regarde mes messages.", "I look at my messages."], ["Je ferme la porte à clé.", "I lock the door."])),
  note("Getting to work or class", "",
    list(["Je prends le bus de sept heures cinquante.", "I take the 7:50 bus."], ["Le trajet dure trente minutes.", "The journey takes thirty minutes."], ["Je change à la station Berri.", "I change at Berri station."], ["J’arrive au bureau vers neuf heures.", "I get to the office at about nine."], ["Il y a des embouteillages.", "There are traffic jams."], ["J’ai raté mon bus.", "I missed my bus."]),
    choose("How do you travel?", ["prendre and the vehicle", "Je [prends] le métro.", "I take the metro.", "a"], ["aller en and the vehicle", "Je vais au travail [en] métro.", "I go to work by metro.", "b"])),
  note("At work", "",
    list(["Je commence à neuf heures.", "I start at nine."], ["Je réponds aux e-mails.", "I answer emails."], ["J’ai une réunion à onze heures.", "I have a meeting at eleven."], ["Je fais une pause.", "I take a break."], ["Je déjeune avec mes collègues.", "I have lunch with my colleagues."], ["Je finis à dix-sept heures.", "I finish at 5 pm."], ["Je travaille de nuit.", "I work nights."], ["Je fais des heures supplémentaires.", "I work overtime."], ["C’est mon jour de congé.", "It’s my day off."]),
    tip("In many French offices, lunch lasts an hour, sometimes more, and people do not eat at their desk.")),
  note("Your evening", "",
    list(["Je rentre à la maison.", "I go home."], ["Je fais les courses.", "I do the shopping."], ["Je prépare le dîner.", "I make dinner."], ["Je fais la vaisselle.", "I wash the dishes."], ["J’appelle ma famille.", "I call my family."], ["J’étudie une heure.", "I study for an hour."], ["Je regarde une série.", "I watch a series."], ["Je me couche vers onze heures.", "I go to bed at about eleven."])),
  note("How often do you do it?", "Put the short adverb after the verb.",
    line(["jamais", "0%"], ["rarement", "10%"], ["parfois", "40%"], ["souvent", "70%"], ["toujours", "100%"]),
    list(["Je cuisine souvent.", "I often cook."], ["Je ne mange jamais au restaurant.", "I never eat in restaurants."], ["D’habitude, je me lève tôt.", "I usually get up early."], ["Je fais du sport deux fois par semaine.", "I do sport twice a week."], ["Ça dépend des jours.", "It depends on the day."])),
  note("Link your day together", "Without links, a routine sounds like a list. Use these between your sentences.",
    table("#Link | Example", ["d’abord | D’abord, je me lave.", "first"], ["puis | Puis, je m’habille.", "then"], ["avant de | Avant de partir, je bois un thé.", "before leaving"], ["après | Après le travail, je rentre.", "after work"], ["pendant que | Je lis pendant que le riz cuit.", "while the rice is cooking"], ["enfin | Enfin, je dors.", "finally"])),
  note("Weekends are different", "Contrast is an easy way to say more. Use *mais* and *en semaine*, *le week-end*.",
    list(["En semaine, je me lève à six heures.", "On weekdays, I get up at six."], ["Le week-end, je dors jusqu’à neuf heures.", "At the weekend, I sleep until nine."], ["Le samedi, je fais le ménage.", "On Saturdays, I clean the house."], ["Le dimanche, je ne fais rien !", "On Sundays, I do nothing!"])),
  note("Ask about someone’s day", "",
    list(["Tu te lèves à quelle heure ?", "What time do you get up?"], ["Tu commences à quelle heure ?", "What time do you start?"], ["Qu’est-ce que tu fais le soir ?", "What do you do in the evening?"], ["Tu travailles le week-end ?", "Do you work at weekends?"], ["Comment s’est passée ta journée ?", "How was your day?"], ["Bien, merci, mais je suis fatigué.", "Good, thanks, but I’m tired. (a man)"])),
  note("Common mistakes", "",
    mistakes(
      ["Je ne pas travaille.", "Je ne travaille pas.", "The verb stands between *ne* and *pas*."],
      ["Je prends mon déjeuner à le bureau.", "Je déjeune au bureau.", "*À* and *le* give *au*."],
      ["Je vais à la maison à six heures. (after work)", "Je rentre à six heures.", "Going back home is *rentrer*."],
      ["J’ai perdu mon bus.", "J’ai raté mon bus.", "*Perdre* is to lose a thing. To miss a bus is *rater*, or in Québec often *manquer*."],
    )),
  note("Check yourself", "",
    check(
      ["Say “We don’t work today”.", "*Nous ne travaillons pas aujourd’hui.*"],
      ["Say “I never drink coffee in the evening”.", "*Je ne bois jamais de café le soir.*"],
      ["Say “before eating”.", "*avant de manger*"],
      ["Tell your day in eight sentences.", "Use at least three links and three clock times."],
    )),
];

export default notes;
