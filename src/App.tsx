import type { ComponentType } from 'react';
import HomePage from './pages/home/HomePage';
import GamePlaceholder from './pages/games/GamePlaceholder';
import PasseComposeGame from './pages/games/passe-compose';
import PasseComposeMatchGame from './pages/games/passe-compose-match';

// Games with a playable experience. Other catalog slugs fall back to the placeholder.
const playableGames: Record<string, ComponentType> = {
  'passe-compose': PasseComposeGame,
  'passe-compose-match': PasseComposeMatchGame
};

function App() {
  const match = window.location.pathname.match(/^\/games\/([^/]+)\/?$/);
  if (!match) return <HomePage />;

  const slug = decodeURIComponent(match[1]);
  const Game = playableGames[slug];
  return Game ? <Game /> : <GamePlaceholder gameSlug={slug} />;
}

export default App;
