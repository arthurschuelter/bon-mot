# Bon Mot

[![Tests](https://github.com/arthurschuelter/bon-mot/actions/workflows/test.yml/badge.svg)](https://github.com/arthurschuelter/bon-mot/actions/workflows/test.yml)

Bon Mot is a calm, approachable French-learning web app built around short grammar practice games. Choose a topic in the practice room and practice with a quick activity — one little game at a time. A grammar reference library and vocabulary themes sit alongside the games for quieter study.

## Getting started

Requirements: Node.js 20 or newer and npm.

```sh
npm install
npm start
```

### Available scripts

| Command | Description |
| --- | --- |
| `npm start` | Run the app in development mode. |
| `npm test` | Run the test suite in watch mode. |
| `npm run typecheck` | Check TypeScript types without emitting files. |
| `npm run build` | Create an optimized production build in `build/`. |

## Project structure

```text
.github/workflows/       CI workflow that typechecks and runs tests
public/                  HTML template and static assets
src/
  components/            Shared UI components and their `.styles.ts` files
  data/                  Structural topic, game, and vocabulary catalogs plus exercise content
  i18n/                  Language registry, typed message catalogs, and provider
  pages/home/            Practice room
  pages/topics/          Topic hubs
  pages/library/         Grammar reference library, entry pages, and styles
  pages/vocabulary/      Vocabulary themes and empty category pages
  pages/games/           Playable games and the shared placeholder
  styles/GlobalStyle.ts  Global tokens, base rules, and reduced-motion styles
  App.tsx                Route resolution and app entry component
  index.css              Font import and base page reset
DESIGN_STYLE.md          Visual and interaction guidance
PROJECT.md               Product and development documentation
```

## Routes

| Route | Screen |
| --- | --- |
| `/` | Practice room with the topic catalog and category filters |
| `/topics/:topicSlug` | Topic hub listing that topic's games |
| `/games/:gameSlug` | Playable game or the shared game placeholder |
| `/library` | Grammar reference library index |
| `/library/:topicSlug` | Grammar reference entry with pattern, key points, example, tip, full theory, and a practice link |
| `/vocabulary` | Vocabulary theme index |
| `/vocabulary/:categorySlug` | Vocabulary category page, empty for now |

Unknown topic, game, library entry, and vocabulary category URLs show a not-found screen with a link back to the relevant section.

## Styling

The interface is styled with [`styled-components`](https://styled-components.com/). Global tokens and base element rules live in `src/styles/GlobalStyle.ts`, which is mounted once in `src/index.tsx`; `src/index.css` only handles the font import and base page reset.

Keep component styles next to the component in a matching `.styles.ts` file (for example `Sidebar.tsx` → `Sidebar.styles.ts`) and import them as a namespace (`import * as S from './Sidebar.styles'`). Shared layout pieces live in `src/components/Layout.styles.ts`. Use transient props (prefixed with `$`) for style variants so they are not forwarded to the DOM, and put media queries inside the styled component they affect. CSS custom properties such as `var(--green)` and `var(--serif)` remain available everywhere. See [PROJECT.md](PROJECT.md#styling-with-styled-components) for more detail.

## Testing and CI

```sh
npm test -- --watchAll=false
npm run typecheck
```

Tests use React Testing Library and cover the practice room, topic and game routes, the grammar library index and dedicated reference entries (including theory tables and examples), vocabulary themes and category pages, all six passé composé games, sidebar behavior, not-found states, and interface translations. The GitHub Actions workflow in [`.github/workflows/test.yml`](.github/workflows/test.yml) runs type checking and the full test suite on every push to `main` and every pull request.
