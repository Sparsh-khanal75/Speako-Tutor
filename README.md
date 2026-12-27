# Parcours

Learn French through English and Nepali, on the way to the TEF. Made for Nepali speakers with good English who are starting French from zero.

## What works now

- 15 lessons in three units, with five exercise types: multiple choice, fill the gap, listening, word order and matching
- XP for each lesson, and a daily streak that follows the learner's own calendar day
- Missed exercises come back at the end of the lesson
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

## Where things are

| Path | What it holds |
|---|---|
| `src/content` | Lessons, one file per unit. `course.ts` lists the units |
| `src/lib/grade.ts` | Marking, used by both the browser and the server |
| `public/audio` | A recording for each listening question, named after its sentence. `npm test` names any that are missing |
| `src/lib/progress.ts` | XP and streak rules |
| `src/components/lesson-player.tsx` | The lesson screen |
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

Flashcards from mistakes, an AI conversation tutor, then TEF practice.
