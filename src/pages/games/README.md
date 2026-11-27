# Minigames

The game catalog lives in `src/data/games.ts`. Entries follow the exported `Game` interface. Set `topicSlug` to a topic from `src/data/topics.ts` to list the game on that topic's hub. The game's own `slug` maps to `/games/:gameSlug`. The shared `GamePlaceholder` page handles that route until a playable component is registered in `src/App.tsx`.

Suggested structure when building a game:

```
src/pages/games/
  GamePlaceholder.tsx
  passe-compose/
    PasseComposeGame.tsx
    index.ts
  imparfait/
    ImparfaitGame.tsx
    index.ts
```

Keep reusable game UI in `src/components/` and shared game data or question sets in `src/data/`.
