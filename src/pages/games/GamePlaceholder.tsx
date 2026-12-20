import type { Game } from '../../data/games';
import { topicPath } from '../../data/topics';
import type { Topic } from '../../data/topics';
import { useI18n } from '../../i18n';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import * as S from './GamePlaceholder.styles';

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
    <S.PlaceholderPage>
      <S.PlaceholderTopbar><LanguageSwitcher /></S.PlaceholderTopbar>
      <S.PlaceholderBack href={topicPath(topic.slug)}>{copy.common.backLink(topicCopy.title)}</S.PlaceholderBack>
      <S.PlaceholderCategory>{copy.catalog.categories[topic.category]} · {gameCopy.level}</S.PlaceholderCategory>
      <h1>{gameCopy.title}</h1>
      <p>{gameCopy.description}</p>
      <S.PlaceholderPanel><span>✳</span><h2>{copy.placeholder.panelTitle}</h2><p>{copy.placeholder.panelText}</p></S.PlaceholderPanel>
    </S.PlaceholderPage>
  );
}
