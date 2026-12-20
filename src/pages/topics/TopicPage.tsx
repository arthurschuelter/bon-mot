import * as C from '../../components/Catalog.styles';
import CatalogCard from '../../components/CatalogCard';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import * as L from '../../components/Layout.styles';
import Sidebar from '../../components/Sidebar';
import { games } from '../../data/games';
import type { Topic } from '../../data/topics';
import { useI18n } from '../../i18n';
import * as S from './TopicPage.styles';

const weekInMilliseconds = 7 * 24 * 60 * 60 * 1000;

export default function TopicPage({ topic }: { topic: Topic }) {
  const { copy } = useI18n();
  const topicCopy = copy.catalog.topics[topic.slug];
  const topicGames = games.filter(game => game.topicSlug === topic.slug);
  const hasGames = topicGames.length > 0;
  const now = Date.now();

  return (
    <L.AppShell>
      <Sidebar />
      <L.MainContent>
        <L.Topbar>
          <L.Breadcrumb as="nav" aria-label={copy.common.breadcrumb}>
            <a href="/">{copy.common.practiceRoom}</a><span aria-hidden="true">/</span><strong aria-current="page">{topicCopy.title}</strong>
          </L.Breadcrumb>
          <LanguageSwitcher />
        </L.Topbar>
        <S.TopicIntro aria-labelledby="topic-title">
          <S.TopicEyebrow><L.EyebrowLine />{copy.catalog.categories[topic.category]}</S.TopicEyebrow>
          <h1 id="topic-title">{topicCopy.title}</h1>
          <p>{topicCopy.description}</p>
        </S.TopicIntro>
        <C.GamesSection aria-labelledby="topic-games-heading">
          {!hasGames ? (
            <C.SectionHeading><h2 id="topic-games-heading">{copy.topic.noGamesLead} <em>{copy.topic.noGamesEmphasis}</em></h2></C.SectionHeading>
          ) : (
            <C.SectionHeading><h2 id="topic-games-heading">{copy.topic.chooseLead} <em>{copy.topic.chooseEmphasis}</em></h2></C.SectionHeading>
          )}
          <S.TopicGamesGrid>
            {topicGames.map(({ slug, icon, tone, createdAt }) => {
              const gameCopy = copy.catalog.games[slug];
              const age = now - Date.parse(createdAt);
              return (
                <CatalogCard
                  key={slug}
                  href={`/games/${slug}`}
                  title={gameCopy.title}
                  description={gameCopy.description}
                  icon={icon}
                  tone={tone}
                  detail={gameCopy.level}
                  isNew={age >= 0 && age < weekInMilliseconds}
                />
              );
            })}
          </S.TopicGamesGrid>
        </C.GamesSection>
      </L.MainContent>
    </L.AppShell>
  );
}
