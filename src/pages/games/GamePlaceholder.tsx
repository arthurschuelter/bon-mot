import type { Game } from '../../data/games';
import { topicPath } from '../../data/topics';
import type { Topic } from '../../data/topics';

// Shared shell for future minigames. Add each game's actual UI in its own folder.
interface GamePlaceholderProps {
  game: Game;
  topic: Topic;
}

export default function GamePlaceholder({ game, topic }: GamePlaceholderProps) {
  return (
    <main className="placeholder-page">
      <a className="placeholder-back" href={topicPath(topic.slug)}>← Back to {topic.title}</a>
      <span className="placeholder-category">{topic.category} · {game.level}</span>
      <h1>{game.title}</h1>
      <p>{game.description}</p>
      <div className="placeholder-panel"><span>✳</span><h2>Your game goes here.</h2><p>This is a blank page template for a future minigame.</p></div>
    </main>
  );
}
