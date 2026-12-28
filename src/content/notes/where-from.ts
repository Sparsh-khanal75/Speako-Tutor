import { check, choose, list, mistakes, note, pattern, table, tip } from "../kit";

const notes = [
  note("The question you will hear most", "Abroad, “Where are you from?” comes right after your name. This lesson helps you give a good answer, and then tell people something about home.",
    list(["Vous venez d’où ?", "Where are you from? (polite)"], ["Tu viens d’où ?", "Where are you from? (friend)"], ["Vous êtes de quel pays ?", "Which country are you from?"], ["Vous êtes d’origine indienne ?", "Are you of Indian origin?"])),
  note("Countries have a gender", [
    "Most countries ending in e are feminine: *la France*, *l’Inde*. Most others are masculine: *le Népal*, *le Canada*.",
    "That decides the small word for “in” and “from”. Masculine: *au Népal*, *du Népal*. Feminine: *en France*, *de France*.",
  ],
    table("#Kind | in, to | from",
      ["masculine | au Népal | du Népal", "Nepal"], ["masculine | au Canada | du Canada", "Canada"], ["feminine | en France | de France", "France"], ["with a vowel | en Inde | d’Inde", "India"], ["plural | aux États-Unis | des États-Unis", "United States"], ["city | à Katmandou | de Katmandou", "Kathmandu"]),
    list(["Je viens du Népal.", "I come from Nepal."], ["J’habite en Inde.", "I live in India."], ["J’habite au Canada.", "I live in Canada."])),
  note("Born, raised, living", "Many of us have more than one place. These sentences tell the whole story.",
    list(["Je suis né à Pokhara. / Je suis née à Pokhara.", "I was born in Pokhara. (man / woman)"], ["J’ai grandi dans un village.", "I grew up in a village."], ["Ma famille vit au Népal.", "My family lives in Nepal."], ["J’habite à Lyon depuis trois mois.", "I’ve been living in Lyon for three months."], ["Avant, j’habitais à Delhi.", "Before, I lived in Delhi."]),
    tip("*Depuis* with the present means it is still true. *J’habite ici depuis un an* is मैले यहाँ एक वर्षदेखि बसेको छु.")),
  note("Nationality and language", [
    "A man is *népalais*, a woman is *népalaise*. You hear the s only in *népalaise*.",
    "The language is *le népali*. Languages, and nationalities used as adjectives, have no capital letter.",
  ],
    list(["Je suis népalais. / Je suis népalaise.", "I am Nepali. (man / woman)"], ["Je parle népali et anglais.", "I speak Nepali and English."], ["Je parle un peu français.", "I speak a little French."]),
    table("country | m:man | f:woman | language", ["le Népal | népalais | népalaise | le népali", "Nepal"], ["l’Inde | indien | indienne | le hindi", "India"], ["la France | français | française | le français", "France"], ["le Canada | canadien | canadienne | l’anglais", "Canada"], ["la Chine | chinois | chinoise | le chinois", "China"])),
  note("How well do you speak it?", "From zero to perfect:",
    list(["Je ne parle pas chinois.", "I don’t speak Chinese."], ["Je comprends un peu.", "I understand a little."], ["Je me débrouille.", "I get by."], ["Je parle assez bien anglais.", "I speak English quite well."], ["Je parle couramment anglais.", "I speak English fluently."], ["Je suis bilingue.", "I’m bilingual."], ["C’est ma langue maternelle.", "It’s my mother tongue."], ["J’ai un niveau A1.", "I have level A1."]),
    tip("When someone praises your French, a modest *Merci, j’apprends encore* (thank you, I’m still learning) sounds very natural.")),
  note("Tell them about Nepal", "People will ask. Here are sentences you can use as they are.",
    list(["Le Népal est entre l’Inde et la Chine.", "Nepal is between India and China."], ["La capitale est Katmandou.", "The capital is Kathmandu."], ["Il y a de hautes montagnes.", "There are high mountains."], ["L’Everest est la plus haute montagne du monde.", "Everest is the highest mountain in the world."], ["On mange beaucoup de riz et de lentilles.", "People eat a lot of rice and lentils."], ["Notre plus grande fête s’appelle Dashain.", "Our biggest festival is called Dashain."], ["Les enfants jouent avec des cerfs-volants.", "Children play with kites."], ["Les gens sont très accueillants.", "People are very welcoming."], ["Tu dois venir un jour !", "You must come one day!"]),
    list(["le nord", "the north"], ["le sud", "the south"], ["l’est", "the east"], ["l’ouest", "the west"], ["la montagne", "the mountains"], ["la campagne", "the countryside"], ["une rivière", "a river"], ["un lac", "a lake"], ["la frontière", "the border"])),
  note("Describe your town", "",
    pattern([["C’est", "it is", "v"], ["une petite ville", "what"], ["près de", "near", "b"], ["Pokhara", "where"]], ["C’est une petite ville près de Pokhara.", "It’s a small town near Pokhara."], ["C’est un village dans l’est du pays.", "It’s a village in the east of the country."]),
    list(["C’est à deux heures de la capitale.", "It’s two hours from the capital."], ["C’est calme.", "It’s quiet."], ["Il y a beaucoup de monde.", "It’s crowded."], ["Il n’y a pas beaucoup de travail.", "There isn’t much work."], ["Mon pays me manque.", "I miss my country."]),
    tip("*Manquer* works backwards: “my country is missing to me”. *Tu me manques* means “I miss you”.")),
  note("Why are you here?", "",
    choose("Your reason", ["work", "Je suis ici [pour] le travail.", "I’m here for work.", "a"], ["studies", "Je suis ici [pour] étudier.", "I’m here to study.", "b"], ["family", "Je suis ici [avec] ma famille.", "I’m here with my family.", "c"]),
    list(["Je suis en vacances.", "I’m on holiday."], ["J’ai un visa d’étudiant.", "I have a student visa."], ["Je voudrais rester au Canada.", "I’d like to stay in Canada."], ["Je suis résident permanent.", "I’m a permanent resident. (man)"])),
  note("A short talk on the train", "",
    list(["Vous n’êtes pas d’ici ?", "You’re not from here?"], ["Non, je viens du Népal.", "No, I come from Nepal."], ["Ah, c’est loin ! C’est beau ?", "Oh, that’s far! Is it beautiful?"], ["Oui, très beau. Il y a l’Himalaya.", "Yes, very. There’s the Himalaya."], ["Vous parlez bien français !", "You speak French well!"], ["Merci, c’est gentil. J’apprends depuis six mois.", "Thank you, that’s kind. I’ve been learning for six months."])),
  note("Common mistakes", "",
    mistakes(
      ["Je viens de Népal.", "Je viens du Népal.", "*De* and *le* melt into *du*."],
      ["Je suis Népal.", "Je suis népalais.", "You are the adjective, not the country."],
      ["Je parle népalais.", "Je parle népali.", "*Népali* is the language."],
      ["J’habite en Canada.", "J’habite au Canada.", "*Le Canada* is masculine."],
    )),
  note("Check yourself", "",
    check(
      ["In, and from: Japon, Belgique, Philippines", "*au Japon, du Japon*; *en Belgique, de Belgique*; *aux Philippines, des Philippines*"],
      ["Say “I grew up in Kathmandu”.", "*J’ai grandi à Katmandou.*"],
      ["Say two things about Nepal.", "Take them from the list, then add one of your own."],
      ["Say “She is Canadian and she speaks French”.", "*Elle est canadienne et elle parle français.*"],
    )),
];

export default notes;
