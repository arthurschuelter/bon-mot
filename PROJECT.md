# Bon Mot project documentation

Bon Mot is a small French-learning web app built around short, approachable grammar practice games. Learners browse topics in the practice room, then open a topic to see its games. The two passé composé games are playable. The other game routes use a shared placeholder screen.

## Current experience

- A responsive practice-room home page with a topic catalog and filters for past tenses, verb forms, and grammar.
- Six topic hubs under `/topics/:topicSlug`, with seven games across them. The Passé composé hub lists both playable games at `/topics/passe-compose`.
- A playable passé composé sentence builder at `/games/passe-compose`: learners fill two blanks (subject + helper verb, then past participle) from word tiles, get a hint and a second try when wrong, and see a review at the end. Its sentences live in `src/data/passeCompose.ts`.
- A playable passé composé matching game at `/games/passe-compose-match`: learners drag (or tap) conjugated verbs from a bank, including a couple of wrong forms, into the blanks of several sentences at once, check them together, and get hints and a second try for misses. Its sentences live in `src/data/passeComposeMatch.ts`.
- A language selector in the page header switches the interface between English, Portuguese, and French. The choice is remembered in the browser; the exercise sentences and grammar content stay in their original language.
- A shared game placeholder that shows a game's title, category, level, and description until its interactive experience is implemented.
- A warm visual system documented in [DESIGN_STYLE.md](DESIGN_STYLE.md).

## Technology

- React 19, bootstrapped with Create React App (`react-scripts`).
- TypeScript with strict type checking for application code and tests.
- `styled-components` for selected reusable components; global and page styles also use CSS.
- React Testing Library and Jest through the Create React App scripts.

## Getting started

Requirements: Node.js and npm.

```sh
npm install
npm start
```

The development server opens the app locally. Create a production build with:

```sh
npm run build
```

Run the test suite with `npm test`. Check TypeScript types with `npm run typecheck`.

## Project structure

```text
public/                  HTML template and static assets
src/
  components/            Shared interface components (such as the sidebar and language switcher)
  data/                  Structural topic catalog, game catalog, and question sets
  i18n/                  Interface language registry, typed message catalogs, and provider
  pages/home/            Practice-room page and its styled components
  pages/topics/          Topic hub and its game list
  pages/games/           Shared placeholder and future game experiences
  App.tsx                Application entry component
  App.css, index.css     Page and global styles
DESIGN_STYLE.md          Visual and interaction guidance
PROJECT.md               Product and development documentation
```

Define topics in `src/data/topics.ts`. Add games in `src/data/games.ts` and set each game's `topicSlug` to the topic where it should appear. A game's `slug` still determines its `/games/:gameSlug` URL. Use `.tsx` for React components and `.ts` for other modules. Keep new screens aligned with the design guidance in `DESIGN_STYLE.md`.

## Interface languages

The interface is localized without an external dependency:

- `src/i18n/types.ts` defines the supported `locales` and the typed `Messages` shape. Every dictionary must implement all keys, so a missing translation fails type checking.
- `src/i18n/en.ts`, `src/i18n/pt.ts`, and `src/i18n/fr.ts` hold interface copy plus localized catalog titles, descriptions, and levels.
- `src/i18n/index.tsx` registers each locale, restores and saves the preference in `localStorage`, and keeps the document's `lang` attribute in sync. Components read copy through `useI18n()`.
- `src/data` keeps structural catalog data (slugs, categories, icons, and tones); display text lives with the dictionaries.
- `LanguageSwitcher` is rendered in the page header on every route.

To add a language, add its code to `locales` in `src/i18n/types.ts`, create a dictionary that implements `Messages`, and register it in `src/i18n/index.tsx`. The switcher and every screen update automatically. Exercise sentences and grammar hints are learning content, so the interface layer intentionally leaves them in their original language.

## Roadmap

These are proposed future features; they are not implemented yet.

1. **Add the remaining catalog games** — Create focused activities for the imparfait, past-tense choice, present-tense conjugation, agreement, and pronouns.
2. **Add progress tracking** to show completed activities and streaks, with progress persistence across visits.
3. **Create a grammar reference library** with concise explanations and examples linked to related practice games.
4. **Improve learning preferences** so learners can choose difficulty and session length, with accessible settings for motion and presentation.

## Design documentation

See [DESIGN_STYLE.md](DESIGN_STYLE.md) for colors, typography, layout patterns, responsive behavior, and accessibility guidance.
