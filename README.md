# Speako

Learn French through English and Nepali, on the way to the TEF. Made for Nepali speakers with good English who are starting French from zero.

## What works now

- A home page that opens with one night-time camera shot. Scrolling moves the camera through the headline to a paper kite, which comes apart to show what is in a lesson
- 35 short lessons to read, in seven units: 20 that build A1 step by step, then 15 for real situations
- Touch any French to hear it, at normal or slow speed
- One colour code for grammar: blue is masculine, red is feminine, yellow is plural, green is verbs and grey is "not"
- Diagrams instead of long rules: sentence patterns, choices, timelines, clocks, a body and more
- A short dialogue at the end of every lesson
- Optional practice with five exercise types. Missed exercises come back at the end
- Flashcards that make themselves, from the words of lessons you read and the questions you miss. [FSRS](https://github.com/open-spaced-repetition/ts-fsrs) decides when each one comes back
- XP, and a daily streak that follows the learner's own calendar day
- Guest mode: lessons need no account, and progress stays in the browser
- Accounts with email and password. Guest progress moves into the account at the first login

## Run it

Needs Node 22 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Without any keys the app runs in guest mode.

## Turn on accounts

1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL editor, run the files in `supabase/migrations`, oldest first.
3. Under Authentication > URL Configuration, set the site URL to `http://localhost:3000` and add `http://localhost:3000/auth/callback` as a redirect URL. Add your live address too once you deploy.
4. Copy `.env.example` to `.env.local` and fill in the project URL and publishable key.
5. Restart the app.

### Google login

The "Continue with Google" button shows up once Google is switched on in Supabase.

1. In the [Google Cloud console](https://console.cloud.google.com/auth/clients), create an OAuth client of type "Web application". Add `https://<your-project>.supabase.co/auth/v1/callback` as an authorised redirect URI.
2. In Supabase, under Authentication > Sign In / Providers > Google, switch it on and paste the client ID and secret. Keep the secret out of this repository.
3. In the Google console, under Audience, publish the app. Until then only the test users you list can log in.

## Where things are

| Path | What it holds |
|---|---|
| `src/content` | Lessons and dialogues. `course.ts` lists the units, and `types.ts` describes every block a lesson can use. `in-short.ts` has the key points and quick answers of each lesson |
| `src/lib/grade.ts` | Marking, used by both the browser and the server |
| `public/audio` | A recording of every piece of French you can touch, named after its text. `npm test` names any that are missing |
| `src/lib/progress.ts` | XP and streak rules |
| `src/lib/cards.ts` | Which cards a learner has, and when each one is due |
| `src/components/cards.tsx` | The cards page |
| `src/components/hero.tsx` | The opening of the home page: its words, and when the scene may start |
| `src/lib/scene` | The scene, drawn with [three.js](https://threejs.org). `index.ts` holds the camera's path, `build.ts` the objects and `lens.ts` the depth of field |
| `src/app/pictures` | Still pictures of the scene, for browsers without 3D, data saving and very short windows |
| `src/components/blocks.tsx`, `pictures.tsx` | Pattern blocks and drawings |
| `src/components/lesson-player.tsx` | The practice screen |
| `src/app/actions.ts` | Sign up, log in and saving results |
| `supabase/migrations` | Tables and access rules |

Lesson content is in code so that types and tests check it. The database holds only learner data, and its access rules limit each person to their own rows.

## Checks

```bash
npm test
npm run typecheck
npm run lint
```

## Credits

The French recordings use a synthetic voice, `ff_siwis` from [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0). That voice is based on the [SIWIS French speech database](https://datashare.ed.ac.uk/handle/10283/2353) (CC BY 4.0).

## Next

An AI conversation tutor, then TEF practice.

The typeface is [Anek](https://github.com/EkType/Anek) (SIL Open Font License, copy in `src/app/fonts`). It covers French, English and Nepali.
