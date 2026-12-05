import type { Game } from '../../data/games';
import { topicPath } from '../../data/topics';
import type { Topic } from '../../data/topics';
import { useI18n } from '../../i18n';
import LanguageSwitcher from '../../components/LanguageSwitcher';

// Shared shell for future minigames. Add each game's actual UI in its own folder.
interface GamePlaceholderProps {
  game: Game;
  topic: Topic;
}

export default function GamePlaceholder({ game, topic }: GamePlaceholderProps) {
  const { copy } = useI18n();
  const topicCopy = copy.catalog.topics[topic.slug];
  const gameCopy = copy.catalog.games[game.slug];

  return (
    <main className="placeholder-page">
      <div className="placeholder-topbar"><LanguageSwitcher /></div>
      <a className="placeholder-back" href={topicPath(topic.slug)}>{copy.common.backLink(topicCopy.title)}</a>
      <span className="placeholder-category">{copy.catalog.categories[topic.category]} · {gameCopy.level}</span>
      <h1>{gameCopy.title}</h1>
      <p>{gameCopy.description}</p>
      <div className="placeholder-panel"><span>✳</span><h2>{copy.placeholder.panelTitle}</h2><p>{copy.placeholder.panelText}</p></div>
    </main>
  );
}
