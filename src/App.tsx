import type { ComponentType } from 'react';
import LanguageSwitcher from './components/LanguageSwitcher';
import * as P from './pages/games/GamePlaceholder.styles';
import { games } from './data/games';
import { topics } from './data/topics';
import type { Topic } from './data/topics';
import { useI18n } from './i18n';
import HomePage from './pages/home/HomePage';
import TopicPage from './pages/topics/TopicPage';
import LibraryPage from './pages/library/LibraryPage';
import LibraryEntryPage from './pages/library/LibraryEntryPage';
import VocabularyPage from './pages/vocabulary/VocabularyPage';
import VocabularyCategoryPage from './pages/vocabulary/VocabularyCategoryPage';
import GamePlaceholder from './pages/games/GamePlaceholder';
import { vocabularyCategories } from './data/vocabulary';
import PasseComposeGame from './pages/games/passe-compose';
import PasseComposeMatchGame from './pages/games/passe-compose-match';
import PasseComposeFillGame from './pages/games/passe-compose-fill';
import PasseComposeChoiceGame from './pages/games/passe-compose-choice';
import PasseComposeTranslateGame from './pages/games/passe-compose-translate';
import PasseComposeHalvesGame from './pages/games/passe-compose-halves';

// Games with a playable experience. Other catalog slugs fall back to the placeholder.
const playableGames = new Map<string, ComponentType<{ topic: Topic }>>([
  ['passe-compose', PasseComposeGame],
  ['passe-compose-match', PasseComposeMatchGame],
  ['passe-compose-fill', PasseComposeFillGame],
  ['passe-compose-choice', PasseComposeChoiceGame],
  ['passe-compose-translate', PasseComposeTranslateGame],
  ['passe-compose-halves', PasseComposeHalvesGame]
]);

function decodeSlug(slug: string) {
  try {
    return decodeURIComponent(slug);
  } catch {
    return null;
  }
}

function App() {
  const { copy } = useI18n();
  const { pathname } = window.location;
  if (pathname === '/library' || pathname === '/library/') return <LibraryPage />;

  const libraryMatch = pathname.match(/^\/library\/([^/]+)\/?$/);
  if (libraryMatch) {
    const slug = decodeSlug(libraryMatch[1]);
    const topic = topics.find(item => item.slug === slug);
    if (!topic) {
      return (
        <P.PlaceholderPage>
          <P.PlaceholderTopbar><LanguageSwitcher /></P.PlaceholderTopbar>
          <p>{copy.notFound.libraryEntry}</p>
          <a href="/library">{copy.notFound.backLibrary}</a>
        </P.PlaceholderPage>
      );
    }
    return <LibraryEntryPage topic={topic} />;
  }

  if (pathname === '/vocabulary' || pathname === '/vocabulary/') return <VocabularyPage />;

  const vocabularyMatch = pathname.match(/^\/vocabulary\/([^/]+)\/?$/);
  if (vocabularyMatch) {
    const slug = decodeSlug(vocabularyMatch[1]);
    const category = vocabularyCategories.find(item => item.slug === slug);
    if (!category) {
      return (
        <P.PlaceholderPage>
          <P.PlaceholderTopbar><LanguageSwitcher /></P.PlaceholderTopbar>
          <p>{copy.notFound.vocabulary}</p>
          <a href="/vocabulary">{copy.notFound.backVocabulary}</a>
        </P.PlaceholderPage>
      );
    }
    return <VocabularyCategoryPage category={category} />;
  }

  const match = pathname.match(/^\/(topics|games)\/([^/]+)\/?$/);
  if (!match) return <HomePage />;

  const [, section, pathSlug] = match;
  const slug = decodeSlug(pathSlug);
  const game = section === 'games' ? games.find(item => item.slug === slug) : undefined;
  const topic = topics.find(item => item.slug === (section === 'topics' ? slug : game?.topicSlug));

  if (!topic) {
    return (
      <P.PlaceholderPage>
        <P.PlaceholderTopbar><LanguageSwitcher /></P.PlaceholderTopbar>
        <p>{section === 'topics' ? copy.notFound.topic : copy.notFound.practice}</p>
        <a href="/">{copy.notFound.back}</a>
      </P.PlaceholderPage>
    );
  }

  if (!game) return <TopicPage topic={topic} />;

  const Game = playableGames.get(game.slug);
  return Game ? <Game topic={topic} /> : <GamePlaceholder game={game} topic={topic} />;
}

export default App;
