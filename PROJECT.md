# Bon Mot project documentation

Bon Mot is a small French-learning web app built around short, approachable grammar practice games. Learners browse topics in the practice room and open a topic to see its games. The six passé composé games are playable and currently the only entries in the game catalog. A grammar reference library explains each topic on its own page, and a vocabulary library introduces themes for future word lists.

## Current experience

- A responsive practice-room home page with a topic catalog and filters for past tenses, verb forms, and grammar.
- Six topic hubs under `/topics/:topicSlug`. The Passé composé hub lists all six playable games at `/topics/passe-compose`; the other topics show the no-games state until their games are added.
- A playable passé composé sentence builder at `/games/passe-compose`: learners fill two blanks (subject + helper verb, then past participle) from word tiles, get a hint and a second try when wrong, and see a review at the end. Its sentences live in `src/data/passeCompose.ts`.
- A playable passé composé matching game at `/games/passe-compose-match`: learners drag (or tap) conjugated verbs from a bank, including a couple of wrong forms, into the blanks of several sentences at once, check them together, and get hints and a second try for misses. Its sentences live in `src/data/passeComposeMatch.ts`.
- A fill-in-the-blank game at `/games/passe-compose-fill`: learners type the auxiliary and past participle for sentences drawn from the regular, irregular, être and pronominal exercises. Its questions live in `src/data/passeComposeFill.ts`.
- A translation game at `/games/passe-compose-translate`: learners turn English prompts into full French passé composé sentences, with slash-separated source alternatives accepted. Its prompts live in `src/data/passeComposeTranslate.ts`.
- A multiple-choice game at `/games/passe-compose-choice`: learners choose the correct avoir or être form for verbs whose auxiliary depends on whether they have a direct object. Its questions live in `src/data/passeComposeChoice.ts`.
- A match-the-halves game at `/games/passe-compose-halves`: learners pair each passé composé beginning with its ending from a tile bank. Its pairs live in `src/data/passeComposeHalves.ts`.
- A shared game placeholder for catalog entries without a playable component yet.
- A grammar reference library at `/library`: six topic cards, each linking to its own reference page at `/library/:topicSlug`. Entry pages show the pattern, numbered key points, a French example with a localized translation, a tip, the full reference theory (localized headings, paragraphs, lists, tables and example sentences), a link to practice the topic at `/topics/:topicSlug`, and a way back to the library. The Passé composé reference covers lessons T01–T09 and the “au cinéma” vocabulary.
- A vocabulary library at `/vocabulary`: theme cards for everyday life, food and drink, travel, home and family, work and study, and nature and weather. Each card opens its own `/vocabulary/:categorySlug` page, which intentionally shows an empty placeholder for now.
- A language selector in the page header switches the interface between English, Portuguese, and French. The choice is remembered in the browser. French examples and exercise sentences stay in French; explanations, labels, and interface copy are localized.
- A warm visual system documented in [DESIGN_STYLE.md](DESIGN_STYLE.md).

## Technology

- React 19, bootstrapped with Create React App (`react-scripts`).
- TypeScript with strict type checking for application code and tests.
- `styled-components` for all interface styling; `src/index.css` only holds the font import and base page reset.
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
  components/            Shared interface components and their `.styles.ts` files
  data/                  Structural topic, game, and vocabulary catalogs plus question sets
  i18n/                  Interface language registry, typed message catalogs, and provider
  pages/home/            Practice-room page and its styled components
  pages/topics/          Topic hub and its game list
  pages/library/         Grammar reference library, entry pages, and their styled components
  pages/vocabulary/      Vocabulary theme index and empty category pages
  pages/games/           Shared placeholder and playable games
  styles/GlobalStyle.ts  Global tokens, base rules, and reduced-motion styles
  App.tsx                Application entry component
  index.css              Font import and base page reset
DESIGN_STYLE.md          Visual and interaction guidance
PROJECT.md               Product and development documentation
```

Define topics in `src/data/topics.ts`. Add games in `src/data/games.ts` and set each game's `topicSlug` to the topic where it should appear; a game's `slug` determines its `/games/:gameSlug` URL. Define vocabulary themes in `src/data/vocabulary.ts`. `src/App.tsx` resolves every route directly from `window.location.pathname` and shows a localized not-found screen for unknown topics, games, library entries, and vocabulary categories.

`src/data/` holds structural fields only (slugs, categories, icons, tones, dates, and exercise content). Display copy for topics, games, grammar reference entries, and vocabulary themes lives in `src/i18n/`, so adding a topic or vocabulary theme also requires updating each dictionary. Use `.tsx` for React components and `.ts` for other modules. Keep new screens aligned with the design guidance in `DESIGN_STYLE.md`.

## Styling with styled-components

All interface styles use `styled-components`. There is no page-level `App.css`.

- **Global styles:** `src/styles/GlobalStyle.ts` exports a `createGlobalStyle` component containing the `:root` design tokens, base `body`/`a`/`button` rules, and the `prefers-reduced-motion` override. It is rendered once in `src/index.tsx` alongside `<App />`. `src/index.css` is limited to the Google Fonts import and the base page reset (margin, smoothing, selection color).
- **Component styles:** Keep styles in a sibling `.styles.ts` file named after the component (`Sidebar.tsx` → `Sidebar.styles.ts`, `PasseComposeGame.tsx` → `PasseComposeGame.styles.ts`) and import them with a namespace alias: `import * as S from './Sidebar.styles'`. Shared layout pieces are exported from `src/components/Layout.styles.ts`, and shared catalog pieces from `src/components/Catalog.styles.ts`.
- **Variants:** Use transient props (a leading `$`, such as `$selected`, `$collapsed`, `$tone`) with `styled` generics or explicit prop types. Transient props are not passed through to the DOM. For simple boolean variants, `css` interpolation works well; for palettes, map values through a typed `Record`.
- **Responsive rules:** Put `@media` queries inside the styled component they belong to, next to the base declarations. This keeps each component's breakpoint behavior together. The project uses `1050px` for tablet and `700px` for mobile.
- **Design tokens:** Use CSS custom properties (`var(--paper)`, `var(--line)`, `var(--green)`, `var(--serif)`, `var(--sans)`, `var(--mono)`) for colors and fonts that are shared globally. Component-specific tints can use literal hex values as they do in the existing styles.
- **Global hooks:** A small number of cross-component selectors remain, such as `html.sidebar-collapsed &` on the main content, matching the class toggled by `Sidebar`. Prefer props and composition where possible, and document any new global selector.
- **Testing styles:** Automated tests focus on behavior and accessibility (roles, labels, state attributes, and rendered content). Do not assert exact CSS declarations in unit tests; they are brittle and duplicate the stylesheet. If visual regression coverage becomes useful, add a browser-based screenshot check rather than Jest style assertions.

## Interface languages

The interface is localized without an external dependency:

- `src/i18n/types.ts` defines the supported `locales` and the typed `Messages` shape. Every dictionary must implement all keys, so a missing translation fails type checking.
- `src/i18n/en.ts`, `src/i18n/pt-br.ts`, and `src/i18n/fr.ts` hold interface copy plus localized catalog titles, descriptions, levels, grammar reference entries, and vocabulary themes.
- `src/i18n/index.tsx` registers each locale, restores and saves the preference in `localStorage`, and keeps the document's `lang` attribute in sync. Components read copy through `useI18n()`.
- `src/data` keeps structural catalog data (slugs, categories, icons, and tones); display text lives with the dictionaries.
- `LanguageSwitcher` is rendered in the page header on every route.

To add a language, add its code to `locales` in `src/i18n/types.ts`, create a dictionary that implements `Messages`, and register it in `src/i18n/index.tsx`. The switcher and every screen update automatically. French examples and exercise sentences are learning content, so they stay in French across locales; interface explanations, labels, and translations are localized.

## Roadmap

These are proposed future features; they are not implemented yet.

1. **Add the remaining catalog games** — Create focused activities for the imparfait, past-tense choice, present-tense conjugation, agreement, and pronouns.
2. **Fill in the vocabulary library** — Add word lists and practice activities to the existing `/vocabulary/:categorySlug` pages.
3. **Add progress tracking** to show completed activities and streaks, with progress persistence across visits.
4. **Improve learning preferences** so learners can choose difficulty and session length, with accessible settings for motion and presentation.

## Design documentation

See [DESIGN_STYLE.md](DESIGN_STYLE.md) for colors, typography, layout patterns, responsive behavior, and accessibility guidance.
