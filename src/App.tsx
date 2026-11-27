import type { ComponentType } from 'react';
import { games } from './data/games';
import { topics } from './data/topics';
import type { Topic } from './data/topics';
import HomePage from './pages/home/HomePage';
import TopicPage from './pages/topics/TopicPage';
import GamePlaceholder from './pages/games/GamePlaceholder';
import PasseComposeGame from './pages/games/passe-compose';
import PasseComposeMatchGame from './pages/games/passe-compose-match';

// Games with a playable experience. Other catalog slugs fall back to the placeholder.
const playableGames = new Map<string, ComponentType<{ topic: Topic }>>([
  ['passe-compose', PasseComposeGame],
  ['passe-compose-match', PasseComposeMatchGame]
]);

function decodeSlug(slug: string) {
  try {
    return decodeURIComponent(slug);
  } catch {
    return null;
  }
}

function App() {
  const match = window.location.pathname.match(/^\/(topics|games)\/([^/]+)\/?$/);
  if (!match) return <HomePage />;

  const [, section, pathSlug] = match;
  const slug = decodeSlug(pathSlug);
  const game = section === 'games' ? games.find(item => item.slug === slug) : undefined;
  const topic = topics.find(item => item.slug === (section === 'topics' ? slug : game?.topicSlug));

  if (!topic) {
    return (
      <main className="placeholder-page">
        <p>We couldn't find that {section === 'topics' ? 'topic' : 'practice'}.</p>
        <a href="/">Back to the practice room</a>
      </main>
    );
  }

  if (!game) return <TopicPage topic={topic} />;

  const Game = playableGames.get(game.slug);
  return Game ? <Game topic={topic} /> : <GamePlaceholder game={game} topic={topic} />;
}

export default App;
