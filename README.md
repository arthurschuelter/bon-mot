# Bon Mot

[![Tests](https://github.com/arthurschuelter/bon-mot/actions/workflows/test.yml/badge.svg)](https://github.com/arthurschuelter/bon-mot/actions/workflows/test.yml)

Bon Mot is a calm, approachable French-learning web app built around short grammar practice games. Choose a topic in the practice room and practice with a quick activity — one little game at a time.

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

## Testing and CI

```sh
npm test -- --watchAll=false
npm run typecheck
```

Tests use React Testing Library and cover the practice room, topic and game routes, both playable games, sidebar behavior, and interface translations. The GitHub Actions workflow in [`.github/workflows/test.yml`](.github/workflows/test.yml) runs type checking and the full test suite on every push to `main` and every pull request.
