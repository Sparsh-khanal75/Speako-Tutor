import { check, choose, list, mistakes, note, pattern, steps, table, tip } from "../kit";

const notes = [
  note("Numbers by ear", "You built numbers in Unit 1. Now you must catch them when somebody says them fast: a price, a platform, a phone number. That needs a different kind of training. First, a quick warm-up."),
  note("Zero to twenty", "After sixteen, French simply adds: *dix-sept* is ten-seven, *dix-huit* is ten-eight, *dix-neuf* is ten-nine.",
    list(["un, deux, trois, quatre, cinq", "1, 2, 3, 4, 5"], ["six, sept, huit, neuf, dix", "6, 7, 8, 9, 10"], ["onze, douze, treize, quatorze, quinze", "11, 12, 13, 14, 15"], ["seize, dix-sept, dix-huit, dix-neuf, vingt", "16, 17, 18, 19, 20"]),
    steps("Say each row on one breath.", "Say them backwards, from twenty to zero.", "Say only the even ones: *deux*, *quatre*, *six*.")),
  note("The strange part: 70, 80, 90", [
    "From 70, French does sums. 70 is sixty-ten, 80 is four twenties, and 90 is four twenties and ten.",
    "Both France and Canada use these. In France, phone numbers are read in pairs, so 78 is heard as one number: *soixante-dix-huit*.",
  ],
    list(["trente, quarante, cinquante, soixante", "30, 40, 50, 60"], ["soixante-dix", "70 (60 + 10)"], ["quatre-vingts", "80 (4 × 20)"], ["quatre-vingt-dix", "90 (4 × 20 + 10)"], ["cent", "100"])),
  note("Pairs that sound alike", "Most mistakes happen here. Touch the two again and again until you hear the difference.",
    table("a:this one | b:not this one",
      ["deux | douze", "2, 12"], ["trois | treize", "3, 13"], ["six | seize", "6, 16"], ["cinq | quinze", "5, 15"], ["quinze | cinquante", "15, 50"], ["treize | trente", "13, 30"], ["quatre | quatorze", "4, 14"], ["soixante-trois | soixante-treize", "63, 73"], ["quatre-vingt-trois | quatre-vingt-treize", "83, 93"], ["cent un | cent onze", "101, 111"]),
    tip("The teens end in a buzzing z sound: *onze*, *douze*, *treize*. The tens end in “ahⁿt”: *trente*, *quarante*, *cinquante*.")),
  note("Wait before you write", "With 70 and 90 the number is not finished when you think it is.",
    choose("You hear “soixante…” and then:", ["a small number: 61 to 69", "soixante-[deux]", "62", "a"], ["a number from 10: 70 to 79", "soixante-[douze]", "72", "b"]),
    choose("You hear “quatre-vingt…” and then:", ["a small number: 81 to 89", "quatre-vingt-[quatre]", "84", "a"], ["a number from 10: 90 to 99", "quatre-vingt-[quatorze]", "94", "b"]),
    steps("Hear *soixante* or *quatre-vingt*. Do not write yet.", "Hear the second part.", "Add the two and write the result.")),
  note("Phone numbers", "French numbers have ten digits in five pairs. In Canada there are ten too, but people read them one by one.",
    list(["Quel est votre numéro ?", "What is your number?"], ["Mon numéro, c’est le zéro six, soixante-dix-huit.", "My number is 06 78…"], ["zéro sept, quatre-vingt-un, quarante, seize, douze", "07 81 40 16 12"], ["cinq, un, quatre", "5, 1, 4 (a Montreal code)"], ["Plus lentement, s’il vous plaît.", "More slowly, please."], ["C’est bien soixante-seize ?", "Is it 76? (to check)"], ["Je répète.", "I’ll say it again."]),
    tip("Always read the number back. It is polite, and it is the best way to find your mistakes.")),
  note("Prices", "Say the euros or dollars, then the cents. The word *euro* goes in the middle.",
    pattern([["douze", "12"], ["euros", "currency", "b"], ["cinquante", "50 cents"]], ["douze euros cinquante", "€12.50"], ["trois dollars vingt-cinq", "$3.25"], ["neuf euros quatre-vingt-dix-neuf", "€9.99"]),
    list(["un centime", "a cent (France)"], ["un sou", "a cent (Québec, spoken)"], ["un billet de vingt", "a twenty note"], ["une pièce", "a coin"], ["la monnaie", "change"]),
    tip("*Deux euros*, *trois euros*, *six euros*, *dix euros*: the last letter joins with a z sound. “Deu-zeu-roh”.")),
  note("Numbers on the move", "Buses, platforms, floors, doors: you hear these once, over a loudspeaker.",
    list(["le bus numéro trente-huit", "bus number 38"], ["le train de dix-sept heures dix", "the 17:10 train"], ["quai numéro sept", "platform 7"], ["voie B", "track B"], ["au deuxième étage", "on the second floor"], ["porte vingt-quatre", "gate 24"], ["la chambre cent douze", "room 112"], ["vingt pour cent de réduction", "20% off"])),
  note("Ages, sizes and small sums", "",
    list(["J’ai trente-quatre ans.", "I’m thirty-four."], ["Je fais du trente-neuf.", "I’m a size 39. (shoes)"], ["Je mesure un mètre soixante-cinq.", "I’m 1.65 m tall."], ["Il fait moins quinze.", "It’s minus fifteen."], ["un sur deux", "one in two"], ["la moitié", "half"], ["un tiers", "a third"], ["un quart", "a quarter"], ["le double", "double"])),
  note("Common mistakes", "",
    mistakes(
      ["septante-cinq (in France or Canada)", "soixante-quinze", "*Septante* is for Belgium and Switzerland."],
      ["J’ai trente.", "J’ai trente ans.", "Always add *ans* for an age."],
      ["cinquante euros douze (for €12.50)", "douze euros cinquante", "The big unit comes first."],
      ["quatre-vingts-deux", "quatre-vingt-deux", "The s disappears when a number follows."],
    )),
  note("Check yourself", "Cover the answers and write what you would hear.",
    check(
      ["soixante-seize", "76"], ["quatre-vingt-quinze", "95"], ["cent soixante et onze", "171"],
      ["Say €7.80.", "*sept euros quatre-vingts*"],
      ["Say 06 91 72 13.", "*zéro six, quatre-vingt-onze, soixante-douze, treize*"],
      ["Say your own phone number in pairs.", "Then say it again, faster."],
    )),
];

export default notes;
