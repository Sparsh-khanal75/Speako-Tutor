/** What a lesson comes down to, and the questions learners ask about it. French stands between *stars*. */
export type InShort = { points: string[]; answers: [question: string, answer: string][] };

export const inShort: Record<string, InShort> = {
  alphabet: {
    points: [
      "French has the same 26 letters as English, but other names for them.",
      "The last consonant of a word is usually silent. You often hear only c, r, f and l.",
      "A silent e at the end wakes up the consonant before it: *petit*, *petite*.",
      "Some vowels go through the nose, as in हाँ. Listen to *bon*.",
    ],
    answers: [
      ["Do I have to learn the whole alphabet today?", "No. Start with the letters of your own name and your email address. You will need those first."],
      ["Why are so many letters silent?", "French spelling is much older than the way people speak now. The letters stayed on paper when the sounds were gone."],
      ["Should I read the grey line or listen?", "Listen first. The grey line only helps you remember what you heard."],
    ],
  },
  greetings: {
    points: [
      "Say *bonjour* before anything else. Without it, a question sounds rude.",
      "Use *tu* with friends and children. Use *vous* with everyone else, and with groups.",
      "Give your name with *Je m’appelle* and nothing in between.",
      "*Ça va ?* is a question and also its own answer.",
    ],
    answers: [
      ["What happens if I choose the wrong “you”?", "Nothing bad. If you say vous to a friendly person, they will offer you tu. Starting with vous is always the safe way."],
      ["Is “salut” hello or goodbye?", "Both. But only use *salut* with people you call tu."],
      ["What if I understand nothing at all?", "Say so. *Je ne comprends pas.* Most people will slow down and help you."],
    ],
  },
  "number-patterns": {
    points: [
      "Learn 0 to 16 and the tens up to 60 by heart. The rest is built from them.",
      "70 is sixty and ten, 80 is four twenties, 90 is four twenties and ten.",
      "21, 31, 41, 51, 61 and 71 take “et”. 81 and 91 do not.",
      "Add -ième for “fourth” or “tenth”. Only “first” is different: *premier*.",
    ],
    answers: [
      ["Why does French count in twenties?", "Long ago, people in France counted in twenties as well as in tens. A few numbers kept the habit."],
      ["Do I need to write numbers as words?", "Not often. Saying them and hearing them matters much more, so spend your time there."],
      ["How do I get faster?", "Read every number you see today in French: prices, bus lines, the time on your phone."],
    ],
  },
  "calendar-weather": {
    points: [
      "“On Monday” is just *lundi*. “Every Monday” is *le lundi*.",
      "Days and months have no capital letter.",
      "Talk about the weather with “il fait”: *Il fait froid.*",
      "You “have” cold and hunger: *J’ai froid*, *J’ai faim*.",
    ],
    answers: [
      ["How do I say “in the morning”?", "Just *le matin*. There is no word for “in”, just as there is none for “on” with days."],
      ["Can I say “je suis chaud” when I feel hot?", "Better not. It has another meaning and people may laugh. Say *J’ai chaud*."],
      ["Which number comes first in a date?", "The day, then the month, then the year. In Québec you may also see the year first."],
    ],
  },
  articles: {
    points: [
      "Every noun is masculine or feminine. Learn it together with its small word.",
      "“The” is le, la, l’ or les. “A” is un or une.",
      "For some food or drink, say du, de la or de l’: *Je mange du riz.*",
      "After an amount and after “not”, only de is left.",
    ],
    answers: [
      ["What if I get the gender wrong?", "People will still understand you. Keep talking, and learn the right one next time you hear it."],
      ["How do I find the gender of a new word?", "Look it up. A dictionary writes m. or f. after the word. Then say it aloud with un or une."],
      ["Are English words in French masculine or feminine?", "Mostly masculine, such as le football and le week-end."],
    ],
  },
  "be-and-have": {
    points: [
      "*Être* is “to be”, *avoir* is “to have”. Both are irregular, so learn them by ear.",
      "Age, hunger and thirst go with avoir: *J’ai faim*.",
      "*C’est* means “this is”. *Il y a* means “there is” and “there are”.",
      "“Not” has two parts, and the verb stands between them.",
    ],
    answers: [
      ["Which of the two should I learn first?", "Être today and avoir tomorrow. If you mix them on the same day, they are harder to keep apart."],
      ["Why must I always say “je” or “tu”?", "Because many verb forms sound the same. The small word in front tells people who you mean."],
      ["Will I need these two later?", "All the time. The French past is built with them too."],
    ],
  },
  adjectives: {
    points: [
      "A describing word matches its noun. Add e for feminine and s for plural.",
      "If it already ends in e, the feminine stays the same: *rouge*.",
      "Most describing words come after the noun: *une robe rouge*.",
      "A few short, common ones come before it. BRAGS helps you remember them.",
    ],
    answers: [
      ["Do I have to think about all this while I speak?", "Not at first. Say the word and go on. The right form comes with listening and reading."],
      ["Which form should I learn?", "The feminine one. It lets you hear every letter. Drop its last sound and you usually have the masculine."],
      ["Can I use two describing words after a noun?", "Yes. Put “et” between them, as in English."],
    ],
  },
  "family-colours": {
    points: [
      "Join short sentences with *et*, *mais* and *parce que*.",
      "Say “mon” for a man and “ma” for a woman: *mon père*, *ma mère*.",
      "Colours come after the noun and match it. Marron and orange never change.",
      "Hair and eyes go with avoir and “les”.",
    ],
    answers: [
      ["Does “ma fille” mean my girl or my daughter?", "My daughter. Without “ma”, une fille can be any girl."],
      ["How do I say दाइ or दिदी?", "Add “big”: *mon grand frère*, *ma grande sœur*."],
      ["Do I need all the family words now?", "No. Learn the ones for your own family first. You will use them every time you introduce yourself."],
    ],
  },
  "my-this-which": {
    points: [
      "The small word matches the thing, not the owner. *Ma mère* is right for a man too.",
      "Before a vowel, “ma” becomes “mon”: *mon amie*.",
      "“This” and “that” are one word in French: ce, cet, cette or ces.",
      "“Which” has four spellings and one sound.",
    ],
    answers: [
      ["How do people know if I mean his or her?", "Usually from what you said before. If it is not clear, add *à lui* or *à elle*."],
      ["Are “ses” and “ces” the same?", "They sound the same. In writing, ses is “his” or “her”, and ces is “these”."],
      ["Do I use “votre” for one person?", "Yes, if you say vous to that person."],
    ],
  },
  "going-places": {
    points: [
      "Cities take à. Feminine countries take en. Masculine countries take au.",
      "“From” is de for cities and feminine countries, and du for masculine ones.",
      "À and le always melt into au. À and les melt into aux.",
      "To go to a person, say chez.",
    ],
    answers: [
      ["How do I know if a country is feminine?", "Look at the last letter. If it is an e, the country is nearly always feminine."],
      ["Do “in” and “to” need different words?", "No. The same word does both jobs: *en France* is “in France” and “to France”."],
      ["What about a masculine country that starts with a vowel?", "It takes en, like the feminine ones. So Iran is “en Iran”."],
    ],
  },
  "do-and-play": {
    points: [
      "Games take “jouer à”: *Je joue au football.*",
      "Instruments take “jouer de”: *Je joue du piano.*",
      "Other activities take “faire de”.",
      "“Every day” is “all the days”: *tous les jours*.",
    ],
    answers: [
      ["Can I use faire for everything?", "For sport, nearly always. For cards, chess and other games without sport, use jouer."],
      ["How do I talk about cricket?", "It is a game, and it is masculine, so say “jouer au cricket”."],
      ["Do I say how often first or last?", "Last is the most natural. First also works if you want to stress it."],
    ],
  },
  "er-verbs": {
    points: [
      "Take off -er, then add e, es, e, ons, ez or ent.",
      "Four of the six forms sound the same.",
      "One form means both “I eat” and “I am eating”: *je mange*.",
      "After verbs like aimer, the second verb keeps its -er: *J’aime danser.*",
    ],
    answers: [
      ["What is an infinitive?", "The plain name of a verb, as you find it in a dictionary. In English it is “to eat”, in French *manger*."],
      ["Which verbs should I learn first?", "The ones about your own day: working, living somewhere, eating, speaking, watching."],
      ["Does every -er verb follow this pattern?", "Nearly every one. The big exception is *aller*, to go."],
    ],
  },
  "how-and-how-much": {
    points: [
      "An adverb never changes. No feminine and no plural.",
      "For “-ly”, take the feminine form and add -ment.",
      "A short adverb goes after the verb: *Je mange souvent ici.*",
      "After an amount, use de: *beaucoup d’amis*.",
    ],
    answers: [
      ["Is it “bon” or “bien”?", "*Bon* describes a thing. *Bien* says how you do something."],
      ["Can I say “très beaucoup”?", "No. *Beaucoup* already means “very much”, so it stands alone."],
      ["Why learn adverbs early?", "They are short and never change. One “often” or “slowly” makes a simple sentence say much more."],
    ],
  },
  "verb-families": {
    points: [
      "French verbs live in three families: -er, -ir with -iss-, and all the others.",
      "Family 2 grows a bridge in the plural: *nous finissons*.",
      "Many common -ir verbs have no bridge: *nous dormons*.",
      "“To know” is savoir for facts and connaître for people and places.",
    ],
    answers: [
      ["How do I know which -ir verbs have the bridge?", "You can’t see it. Learn each new -ir verb together with its nous form, and you will always know."],
      ["Are there many irregular verbs?", "Quite a few, but about twenty of them do most of the work. Those are the ones you hear all day."],
      ["Do I have to learn the six wild verbs at once?", "No. One a day is enough. Say it aloud in the morning and again in the evening."],
    ],
  },
  "my-day": {
    points: [
      "Some verbs turn back to you, like a mirror: *je me lève*.",
      "The mirror word changes with the person.",
      "For “not”, wrap the mirror word and the verb together.",
      "After “can”, “must” and “want”, add a plain verb: *je peux*, *je dois*, *je veux*.",
    ],
    answers: [
      ["How do I know that a verb needs the mirror word?", "The dictionary shows it with se in front, such as se laver."],
      ["Is it wrong to leave the mirror word out?", "It changes the meaning. Without it, you wash or wake somebody else."],
      ["What is the difference between “je dois” and “il faut”?", "*Je dois* is about you. *Il faut* is about anyone: it is necessary."],
    ],
  },
  "just-now-and-soon": {
    points: [
      "Soon: aller and a plain verb. *Je vais manger.*",
      "Just now: venir de and a plain verb. *Je viens de manger.*",
      "Later: one word with a new ending, and always an r before it.",
      "“Not” goes around aller, never around the second verb.",
    ],
    answers: [
      ["Can I use the present for tomorrow?", "Yes, if you add a time word such as *demain*. English does the same: “I work tomorrow.”"],
      ["Which irregular futures do I need first?", "Those of être, avoir, aller and faire. You will meet them in nearly every talk about plans."],
      ["How long ago is “just now”?", "Usually a few minutes. For anything earlier, use the past from the next lesson."],
    ],
  },
  "what-you-did": {
    points: [
      "The past has two parts, a helper and a past form: *J’ai mangé*.",
      "Most verbs take avoir. Verbs of coming and going, and all mirror verbs, take être.",
      "After être, the past form matches the person.",
      "“Not” goes around the helper: *Je n’ai pas compris.*",
    ],
    answers: [
      ["Do I have to learn the whole être list now?", "Start with going, coming, arriving, leaving and staying. You will need the rest much less often."],
      ["Will people understand me if I pick the wrong helper?", "Yes. It is a very common mistake, and the meaning stays clear."],
      ["Where do I put “yesterday”?", "At the start or at the end. *Hier* works in both places."],
    ],
  },
  "accents-and-joins": {
    points: [
      "French has five marks. Some change the sound, others only tell two words apart.",
      "A silent last letter wakes up before a vowel: *vous avez*.",
      "Always join after small words such as les, un and nous. Never join after et.",
      "Je, le, ne and que lose their e before a vowel: *j’aime*.",
    ],
    answers: [
      ["Does a missing accent matter?", "In a message to a friend, not much. In an exam it can count as a spelling mistake, so get used to typing it."],
      ["What if I forget to join two words?", "People still understand you. It only sounds a little careful, like someone reading aloud."],
      ["Is a join the same as an apostrophe?", "No. You only hear a join. An apostrophe is also written, because a letter is gone."],
    ],
  },
  "people-and-jobs": {
    points: [
      "What someone is goes with être: *Elle est grande.*",
      "What someone has goes with avoir: hair, eyes, a beard.",
      "To say what hurts, use avoir mal à: *J’ai mal à la tête.*",
      "Jobs take no “a”: *Je suis médecin.*",
    ],
    answers: [
      ["What if a job has only one form?", "Then the same word is used for a man and a woman. Only the small word in front changes."],
      ["What do I say if I am looking for work?", "Say *Je cherche un emploi.* It is a normal answer, and people often have a tip for you."],
      ["Is it rude to describe someone’s looks?", "Hair, height and clothes are fine. Leave weight and age out unless someone asks."],
    ],
  },
  "about-me": {
    points: [
      "Build your introduction in blocks: name, age, home, work or study, free time.",
      "Your nationality matches you: *népalais* for a man, *népalaise* for a woman.",
      "Sit inside it? *en bus*. On it or on foot? *à vélo*, *à pied*.",
      "End with a question, so that the other person can talk.",
    ],
    answers: [
      ["How long should an introduction be?", "Thirty seconds is enough when you meet someone. Prepare one minute for an exam."],
      ["Should I learn it by heart?", "Learn the blocks, not the whole text. Then you can change the order and still sound natural."],
      ["Can I invent things in an exam?", "Yes. Nobody checks your life. If you don’t know the word for your job, choose one that you know."],
    ],
  },
  "say-hello": {
    points: [
      "Walk in, say *bonjour*, and only then ask.",
      "Say *bonsoir* in the evening, and *salut* only to friends.",
      "Not sure which “you” to use? Say *vous*.",
      "Say goodbye before you leave, even in a shop.",
    ],
    answers: [
      ["Should I kiss, shake hands or just smile?", "Wait and do what the other person does. A smile and *bonjour* are always right."],
      ["Must I greet everyone in a waiting room?", "One bonjour for the whole room is enough."],
      ["Can I switch to English when I am stuck?", "Yes, but start in French. People are much more willing to help after a bonjour."],
    ],
  },
  "introduce-yourself": {
    points: [
      "Say *Je m’appelle* and your name, with nothing in between.",
      "Learn the six forms of *être*. Nearly every sentence about you needs one.",
      "No “a” before your job: *Je suis étudiant*.",
      "A woman often adds an e: *étudiante*.",
    ],
    answers: [
      ["Do I give my first name or my full name?", "Your first name with people your age. Both names at an office or on the phone."],
      ["Is “Je suis Asha” wrong?", "No, it is fine. *Je m’appelle* is just more usual when you meet someone."],
      ["What if I don’t know the French word for my job?", "Say where you work instead: a hotel, a shop, a school."],
    ],
  },
  numbers: {
    points: [
      "From 17 on, French adds: *dix-sept* is ten and seven.",
      "70, 80 and 90 are small sums, so wait for the end of the number.",
      "In France phone numbers come in pairs. In Canada they come one by one.",
      "In a price, the euros or dollars come first, then the cents.",
    ],
    answers: [
      ["What if someone says a number too fast?", "Ask them to say it again, or to write it down. French speakers do this too."],
      ["Do I say “and” between euros and cents?", "No. Say the euros, then the cents, with nothing in between."],
      ["How can I practise alone?", "Play a number, write down what you heard, then look. Five a day is enough."],
    ],
  },
  "where-from": {
    points: [
      "Countries that end in e are mostly feminine. Most others are masculine.",
      "“In” is *au Népal* but *en France*.",
      "“From” is *du Népal* but *de France*.",
      "You are népalais or népalaise, and you speak *le népali*.",
    ],
    answers: [
      ["Which words take a capital letter?", "Countries and cities do. Languages do not, and neither does a nationality that describes you."],
      ["Do I say where I was born or where I live?", "Either is right. Many people say both, because it starts a better conversation."],
      ["What if I don’t want to talk about it?", "Give a short answer and ask back: *Et vous ?*"],
    ],
  },
  "ask-question": {
    points: [
      "Casual: raise your voice. Neutral: put *est-ce que* in front. Formal: turn the verb around.",
      "If you learn only one way, learn *est-ce que*. It is always safe.",
      "The question word comes first: *Où est-ce que vous habitez ?*",
      "To say yes to a “not” question, use *si*.",
    ],
    answers: [
      ["Which style should I use in the TEF?", "Mostly est-ce que with vous. Add one or two formal questions to show that you know them."],
      ["Is it rude to only raise my voice?", "No. It is how most people talk. It is just a little casual for a letter or an exam."],
      ["How do I make a question sound polite?", "Start with *excusez-moi* and end with *s’il vous plaît*."],
    ],
  },
  family: {
    points: [
      "“My” follows the other person, not you: *mon père*, *ma mère*, *mes parents*.",
      "In French you have your age: *J’ai vingt ans.*",
      "Son, sa and ses can all mean his or her.",
      "Write the plural s, even though you can’t hear it.",
    ],
    answers: [
      ["Is “ma femme” my woman or my wife?", "My wife. My husband is “mon mari”."],
      ["Which cousin word do I need?", "Cousin for a man and cousine for a woman. French does not say from which side."],
      ["Do I have to answer questions about my family?", "No. A short, friendly answer is enough. In an exam you may invent one."],
    ],
  },
  time: {
    points: [
      "Always say “heures”: *Il est huit heures.*",
      "Quarter and half come after the hour, not before it as in Nepali.",
      "“At” is à: *Le cours est à neuf heures.*",
      "*Lundi* is this Monday. *Le lundi* is every Monday.",
    ],
    answers: [
      ["Do people use the 12-hour or the 24-hour clock?", "Both. Friends use 12 hours. Trains, doctors and offices use 24."],
      ["What if I can’t say the exact time quickly?", "Say the hour and then the minutes, as you read them on your phone. It is always correct."],
      ["Do I need am and pm?", "No. If it is not clear, say *sept heures du matin* or *huit heures du soir*."],
    ],
  },
  routine: {
    points: [
      "Most verbs end in -er and follow one pattern.",
      "“Not” wraps the verb: *Je ne travaille pas.*",
      "How often comes after the verb, how long and when come at the end.",
      "Link your sentences, or your day sounds like a list.",
    ],
    answers: [
      ["Can I leave out “ne”?", "When you chat, many people do. Keep it when you write and in an exam."],
      ["What is the difference between “rentrer” and “aller”?", "*Rentrer* is to go back home. Aller is to go anywhere."],
      ["How do I make my day sound less boring?", "Give one time, one person and one reason. That is enough to make a story."],
    ],
  },
  food: {
    points: [
      "Order with *je voudrais*. “Je veux” can sound abrupt.",
      "Never leave out “some”: *Je mange du riz.*",
      "After “not”, only de is left: *Je ne mange pas de viande.*",
      "In a café you count cups: *un café*.",
    ],
    answers: [
      ["How do I ask for the bill?", "Say *l’addition, s’il vous plaît*. In France it often only comes when you ask."],
      ["What if I don’t know a dish?", "Point at it and ask *Qu’est-ce que c’est ?* It is a normal question, even for French people."],
      ["Do I say “je suis fini” at the end?", "No. Say *J’ai fini*. The other one means that you are ruined."],
    ],
  },
  shopping: {
    points: [
      "*C’est combien ?* is all you need to ask a price.",
      "“This” matches the thing: *ce sac*, *cette veste*, *ces chaussures*.",
      "Colours come after the noun. Petit and grand come before it.",
      "Clothes have une taille, shoes have une pointure.",
    ],
    answers: [
      ["Is it rude to leave without buying?", "Not at all. Say thank you and goodbye on your way out."],
      ["How do I say that something is too expensive?", "*C’est trop cher.* Say it with a smile, and ask if there is another one."],
      ["What if I forget the word for a thing?", "Point and say “this one”. The seller will tell you the word, and you have learned it."],
    ],
  },
  directions: {
    points: [
      "*À droite* is right. *Tout droit* is straight on, and its last t is silent.",
      "“To the” is au, à la, à l’ or aux: *Je vais au marché.*",
      "Listen for the verb at the start: turn, take, go on.",
      "Près, loin, en face and à côté all need de.",
    ],
    answers: [
      ["What if I can’t follow the answer?", "Repeat the last thing you understood. People will correct you or point the way."],
      ["Should I ask “où est” or “je cherche”?", "Both are right. Greet first, and either one sounds polite."],
      ["Do people use north and south?", "Hardly ever in France. They use left, right and things that you can see, such as a church or a bridge."],
    ],
  },
  "find-a-flat": {
    points: [
      "*Il y a* means “there is” and “there are”. It never changes.",
      "Une chambre is a bedroom. Any room is une pièce.",
      "“What is the rent?” is *Quel est le loyer ?*",
      "Keep the same order in every call: greet, ask, react, fix a visit, say thank you.",
    ],
    answers: [
      ["How many questions should I prepare?", "About ten: price, size, floor, furniture, transport, neighbours, and when you can visit."],
      ["What is the difference between “loyer” and “prix”?", "Le loyer is what you pay each month to rent. Le prix is what a thing costs to buy."],
      ["Can I read my questions from paper on the phone?", "Yes, it is a good idea. Just leave time for the answers."],
    ],
  },
  appointment: {
    points: [
      "An appointment is *un rendez-vous*, and French “takes” one: prendre rendez-vous.",
      "After pouvoir comes a plain verb: *Je peux venir.*",
      "Dates use a plain number, but the 1st is special: *le premier mai*.",
      "Three verbs help at the doctor’s: avoir, avoir mal à and être.",
    ],
    answers: [
      ["Does “un rendez-vous” mean a date?", "It can, but usually it is just a fixed meeting, such as one at the bank."],
      ["What if I don’t understand on the phone?", "Ask the person to repeat slowly, then say the day and time back to them."],
      ["What if the time does not suit me?", "Say that you are not free and offer another time at once. That keeps the call short."],
    ],
  },
  yesterday: {
    points: [
      "Most verbs take avoir: *J’ai travaillé.*",
      "Coming and going take être: *Je suis allé au marché.*",
      "For how it was, say *c’était*.",
      "“Ago” comes before the time: *il y a deux jours*.",
    ],
    answers: [
      ["What if I forget a past form in the middle of a story?", "Use another verb that you know. “I made rice” works as well as “I cooked rice”."],
      ["How long should my story be?", "Five or six sentences: when, where, who with, what you did and how it was."],
      ["Do I need the other past now?", "No. *C’était* and *il y avait* are enough for this level."],
    ],
  },
  plans: {
    points: [
      "“I’m going to” is je vais and a plain verb: *Je vais étudier.*",
      "*Passer un examen* is to take an exam. To pass it is *réussir*.",
      "Give a reason with parce que and a sentence, or pour and a plain verb.",
      "After “if”, use the present, never the future.",
    ],
    answers: [
      ["Which future is better in an exam?", "Use both. Take je vais for what is already planned, and the other one for hopes and dreams."],
      ["How many reasons should I give?", "Two are better than one, and an example is better than a third reason."],
      ["This is the last lesson. What now?", "Go back to a lesson that felt hard and read only its mistakes. Then keep up your cards, a few each day."],
    ],
  },
};
