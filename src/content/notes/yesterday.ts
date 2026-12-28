import { check, line, list, mistakes, note, pattern, steps, table, text, tip } from "../kit";

const notes = [
  note("Have + done", [
    "The everyday past has two parts: avoir, then a past form. *J’ai travaillé* means both “I worked” and “I have worked”.",
    "For -er verbs, change -er to -é. The accent matters: *je mange* is “I eat”, *j’ai mangé* is “I ate”.",
  ],
    pattern([["J’ai", "avoir", "v"], ["travaillé", "past form", "b"], ["hier", "when"]], ["J’ai travaillé hier.", "I worked yesterday."]),
    list(["J’ai fini.", "I have finished."], ["J’ai fait mes devoirs.", "I did my homework."], ["J’ai vu un film.", "I saw a film."], ["J’ai pris le bus.", "I took the bus."])),
  note("Went, came, left: use être", [
    "A small group of verbs, mostly about coming and going, uses être. The past form then agrees with the person.",
    "For “not”, wrap the first part: *Je n’ai pas travaillé.*",
  ],
    list(["Je suis allé. / Je suis allée.", "I went. (man / woman)"], ["Elle est arrivée.", "She arrived."], ["Ils sont partis.", "They left."], ["Je suis resté à la maison.", "I stayed at home. (a man)"], ["Nous sommes rentrés tard.", "We came home late."], ["Je ne suis pas sorti.", "I didn’t go out. (a man)"])),
  note("Now tell it: yesterday from morning to night", "You learned the grammar in Unit 4. The new skill is to tell a story. Put the actions on a line.",
    line(["Je me suis levé.", "7:00"], ["J’ai pris le train.", "8:00"], ["J’ai travaillé.", "9:00"], ["J’ai déjeuné.", "12:30"], ["Je suis rentré.", "18:00"], ["J’ai regardé un film.", "21:00"]),
    text("A woman writes *je me suis levée* and *je suis rentrée*. You can’t hear the difference.")),
  note("Order words make a story", "",
    table("#Word | Example", ["d’abord | D’abord, on est allés au marché.", "first"], ["ensuite | Ensuite, on a mangé une glace.", "next"], ["après ça | Après ça, il a commencé à pleuvoir.", "after that"], ["tout à coup | Tout à coup, j’ai entendu un bruit.", "suddenly"], ["heureusement | Heureusement, nous avons trouvé un taxi.", "luckily"], ["finalement | Finalement, tout s’est bien passé.", "in the end"])),
  note("What did you do last weekend?", "This is small talk on every Monday morning.",
    list(["Tu as passé un bon week-end ?", "Did you have a good weekend?"], ["Qu’est-ce que tu as fait ?", "What did you do?"], ["Rien de spécial.", "Nothing special."], ["J’ai dormi !", "I slept!"], ["J’ai vu des amis.", "I saw some friends."], ["J’ai fait le ménage.", "I cleaned the house."], ["On est allés à la plage.", "We went to the beach."], ["J’ai fêté mon anniversaire.", "I celebrated my birthday."], ["J’ai cuisiné des momos.", "I cooked momos."], ["Et toi, ton week-end ?", "And your weekend?"])),
  note("How was it?", "To say how something was, use *c’était*. It comes from another past form, but take it as one word for now.",
    pattern([["C’était", "it was", "v"], ["super", "how", "b"]], ["C’était super !", "It was great!"], ["C’était ennuyeux.", "It was boring."]),
    list(["C’était délicieux.", "It was delicious."], ["C’était trop court.", "It was too short."], ["Il faisait beau.", "The weather was nice."], ["Il faisait froid.", "It was cold."], ["Il y avait beaucoup de monde.", "There were a lot of people."], ["J’étais fatigué.", "I was tired. (a man)"], ["Je me suis bien amusé.", "I had fun. (a man)"], ["Je me suis bien amusée.", "I had fun. (a woman)"]),
    tip("Actions take the two-part past. Background, such as weather, mood and crowds, takes *c’était*, *il faisait* and *il y avait*. That is all you need at this level.")),
  note("Ask about the past", "",
    list(["Où est-ce que tu es allé ?", "Where did you go?"], ["Avec qui ?", "Who with?"], ["Comment tu y es allé ?", "How did you get there?"], ["Tu es resté combien de temps ?", "How long did you stay?"], ["Qu’est-ce que tu as mangé ?", "What did you eat?"], ["Tu as aimé ?", "Did you like it?"], ["Tu as déjà visité le Québec ?", "Have you ever visited Québec?"], ["Non, pas encore.", "No, not yet."], ["Oui, une fois.", "Yes, once."])),
  note("Life events", "For an interview, you talk about your own past. Say the year with *en*.",
    list(["Je suis né en deux mille un.", "I was born in 2001. (a man)"], ["J’ai grandi au Népal.", "I grew up in Nepal."], ["J’ai étudié la gestion.", "I studied management."], ["J’ai obtenu mon diplôme en deux mille vingt-trois.", "I got my degree in 2023."], ["J’ai travaillé trois ans dans une banque.", "I worked in a bank for three years."], ["Je suis arrivé en France il y a six mois.", "I arrived in France six months ago. (a man)"], ["J’ai commencé le français en janvier.", "I started French in January."], ["Je me suis marié l’année dernière.", "I got married last year. (a man)"]),
    tip("“For three years”, when it is finished, needs no small word: *J’ai travaillé trois ans.* If it is still going on, use the present and *depuis*.")),
  note("Things that went wrong", "Bad days make good stories.",
    list(["J’ai perdu mes clés.", "I lost my keys."], ["J’ai raté le train.", "I missed the train."], ["J’ai oublié mon téléphone.", "I forgot my phone."], ["Je suis tombé dans l’escalier.", "I fell on the stairs. (a man)"], ["J’ai cassé un verre.", "I broke a glass."], ["On m’a volé mon portefeuille.", "My wallet was stolen."], ["Je me suis trompé de bus.", "I took the wrong bus. (a man)"], ["Qu’est-ce qui s’est passé ?", "What happened?"], ["Oh non ! C’est dommage.", "Oh no! What a pity."])),
  note("A postcard from Pokhara", "Read it. Find four verbs with *avoir* and two with *être*.",
    list(["Chère Léa,", "Dear Léa,"], ["Nous sommes arrivés à Pokhara samedi.", "We arrived in Pokhara on Saturday."], ["Hier, nous avons fait du bateau sur le lac.", "Yesterday, we went boating on the lake."], ["Nous avons vu les montagnes, c’était magnifique !", "We saw the mountains, it was magnificent!"], ["Le soir, nous sommes allés dans un petit restaurant.", "In the evening, we went to a small restaurant."], ["J’ai mangé du poisson et j’ai pris beaucoup de photos.", "I ate fish and took a lot of photos."], ["Je t’embrasse, Asha", "Love, Asha"]),
    steps("Where are you?", "When did you arrive?", "Three things you did.", "How was it?", "Close with *À bientôt* or *Je t’embrasse* for a friend.")),
  note("Common mistakes", "",
    mistakes(
      ["Je suis travaillé hier.", "J’ai travaillé hier.", "*Travailler* takes *avoir*."],
      ["J’ai allé à la plage.", "Je suis allé à la plage.", "*Aller* takes *être*."],
      ["Hier, je mange du riz.", "Hier, j’ai mangé du riz.", "With *hier*, use the past."],
      ["J’ai fini il y a deux jours avant.", "J’ai fini il y a deux jours.", "*Il y a* already means “ago”."],
      ["C’était super film.", "C’était un super film.", "Keep the article before a noun."],
    )),
  note("Check yourself", "",
    check(
      ["Say “I didn’t sleep well”.", "*Je n’ai pas bien dormi.*"],
      ["A woman says “I went to the doctor’s yesterday”.", "*Hier, je suis allée chez le médecin.*"],
      ["Say “It was very good”.", "*C’était très bon.*"],
      ["Say “We missed the bus”.", "*Nous avons raté le bus.*"],
      ["Tell your last weekend in six sentences.", "Use *d’abord*, *ensuite*, *finalement* and one *c’était*."],
    )),
];

export default notes;
