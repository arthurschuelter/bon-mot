import CatalogCard from '../../components/CatalogCard';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import Sidebar from '../../components/Sidebar';
import { games } from '../../data/games';
import type { Topic } from '../../data/topics';
import { useI18n } from '../../i18n';

const weekInMilliseconds = 7 * 24 * 60 * 60 * 1000;

export default function TopicPage({ topic }: { topic: Topic }) {
  const { copy } = useI18n();
  const topicCopy = copy.catalog.topics[topic.slug];
  const topicGames = games.filter(game => game.topicSlug === topic.slug);
  const hasGames = topicGames.length > 0;
  const now = Date.now();

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <header className="topbar">
          <nav className="breadcrumb" aria-label={copy.common.breadcrumb}>
            <a href="/">{copy.common.practiceRoom}</a><span aria-hidden="true">/</span><strong aria-current="page">{topicCopy.title}</strong>
          </nav>
          <LanguageSwitcher />
        </header>
        <section className="topic-intro" aria-labelledby="topic-title">
          <div className="eyebrow"><span className="eyebrow-line" />{copy.catalog.categories[topic.category]}</div>
          <h1 id="topic-title">{topicCopy.title}</h1>
          <p>{topicCopy.description}</p>
        </section>
        <section className="games-section topic-games" aria-labelledby="topic-games-heading">
          {!hasGames ? (
            <div className="section-heading"><h2 id="topic-games-heading">{copy.topic.noGamesLead} <em>{copy.topic.noGamesEmphasis}</em></h2></div>
          ) : (
            <div className="section-heading"><h2 id="topic-games-heading">{copy.topic.chooseLead} <em>{copy.topic.chooseEmphasis}</em></h2></div>
          )}
          <div className="games-grid">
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
          </div>
        </section>
      </main>
    </div>
  );
}
