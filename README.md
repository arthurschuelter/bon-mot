# Bon Mot

[![Tests](https://github.com/arthurschuelter/bon-mot/actions/workflows/test.yml/badge.svg)](https://github.com/arthurschuelter/bon-mot/actions/workflows/test.yml)

Bon Mot is a calm, approachable French-learning web app built around short grammar practice games. Browse topics in the practice room, open a topic, and practice with a quick activity — one little game at a time.

## Features

- A responsive practice room with topic cards and filters for past tenses, verb forms, and grammar.
- Topic hubs that collect the games for each grammar point.
- Two playable passé composé games:
  - **The passé composé** — build sentences by filling subject/helper and past-participle blanks.
  - **Fill in yesterday** — drag or tap conjugated verbs into the right sentences.
- A shared placeholder screen for games that are still being built.
- Interface languages in English, Portuguese, and French, with the choice remembered between visits.
- A collapsible desktop sidebar whose state persists across visits.
- A warm, editorial visual system with responsive layouts and reduced-motion support.

## Tech stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/) in strict mode
- [Create React App](https://create-react-app.dev/) via `react-scripts`
- [styled-components](https://styled-components.com/) for selected reusable components
- [Jest](https://jestjs.io/) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) for tests

## Getting started

Requirements: Node.js 20 or newer and npm.

```sh
npm install
npm start
```

The development server opens the app at [http://localhost:3000](http://localhost:3000). The page reloads when you edit source files.

### Available scripts

| Command | Description |
| --- | --- |
| `npm start` | Run the app in development mode. |
| `npm test` | Run the test suite in watch mode. |
| `npm run typecheck` | Check TypeScript types without emitting files. |
| `npm run build` | Create an optimized production build in `build/`. |

## Routes

| Route | Screen |
| --- | --- |
| `/` | Practice room with the topic catalog |
| `/topics/:topicSlug` | Topic hub and its game list |
| `/games/passe-compose` | Playable passé composé sentence builder |
| `/games/passe-compose-match` | Playable passé composé matching game |
| `/games/:gameSlug` | Placeholder for games not yet implemented |

## Project structure

```text
.github/workflows/       CI workflow that typechecks and runs tests
public/                  HTML template and static assets
src/
  components/            Shared UI components (sidebar, cards, icons, language switcher)
  data/                  Topic and game catalogs plus exercise content
  i18n/                  Language registry, typed message catalogs, and provider
  pages/home/            Practice room
  pages/topics/          Topic hubs
  pages/games/           Playable games and the shared placeholder
  App.tsx                Route resolution and app entry component
  App.css, index.css     Page and global styles
DESIGN_STYLE.md          Visual and interaction guidance
PROJECT.md               Product and development documentation
```

## Adding content

- **Topics:** define them in `src/data/topics.ts`.
- **Games:** add them in `src/data/games.ts` and set `topicSlug` to the topic where the game should appear. A game's `slug` determines its `/games/:gameSlug` URL.
- **Exercise content:** keep question sets in `src/data/`, following the existing passé composé modules.
- **Interface copy:** add translations to `src/i18n/en.ts`, `src/i18n/pt-br.ts`, and `src/i18n/fr.ts`.

Use `.tsx` for React components and `.ts` for other modules. Every screen should follow the guidance in [DESIGN_STYLE.md](DESIGN_STYLE.md).

## Internationalization

The app localizes its interface without an external dependency:

- `src/i18n/types.ts` defines the supported locales and the typed `Messages` shape, so a missing translation fails type checking.
- `src/i18n/index.tsx` registers each locale, restores and saves the preference in `localStorage`, and keeps the document `lang` attribute in sync.
- Components read copy through `useI18n()`.

To add a language, add its code to `locales`, create a dictionary implementing `Messages`, and register it in `src/i18n/index.tsx`. The language switcher and all screens update automatically. Exercise sentences and grammar hints stay in their original language because they are learning content.

## Testing and CI

```sh
npm test -- --watchAll=false
npm run typecheck
```

Tests use React Testing Library and cover the practice room, topic and game routes, both playable games, sidebar behavior, and interface translations. The GitHub Actions workflow in [`.github/workflows/test.yml`](.github/workflows/test.yml) runs type checking and the full test suite on every push to `main` and every pull request.

## More documentation

- [PROJECT.md](PROJECT.md) — product overview, architecture notes, and roadmap.
- [DESIGN_STYLE.md](DESIGN_STYLE.md) — colors, typography, layout patterns, responsive behavior, and accessibility guidance.
