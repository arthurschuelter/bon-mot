import CatalogCard from '../../components/CatalogCard';
import Sidebar from '../../components/Sidebar';
import { games } from '../../data/games';
import type { Topic } from '../../data/topics';

const weekInMilliseconds = 7 * 24 * 60 * 60 * 1000;

export default function TopicPage({ topic }: { topic: Topic }) {
  const topicGames = games.filter(game => game.topicSlug === topic.slug);
  const hasGames = topicGames.length > 0;
  const now = Date.now();

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <header className="topbar">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">PRACTICE ROOM</a><span aria-hidden="true">/</span><strong aria-current="page">{topic.title}</strong>
          </nav>
        </header>
        <section className="topic-intro" aria-labelledby="topic-title">
          <div className="eyebrow"><span className="eyebrow-line" />{topic.category}</div>
          <h1 id="topic-title">{topic.title}</h1>
          <p>{topic.description}</p>
        </section>
        <section className="games-section topic-games" aria-labelledby="topic-games-heading">
          {!hasGames ? (
            <div className="section-heading"><h2 id="topic-games-heading">No games available yet. <em>Check back soon!</em></h2></div>
          ) : (
            <div className="section-heading"><h2 id="topic-games-heading">Choose a <em>game.</em></h2></div>
          )}
          <div className="games-grid">
            {topicGames.map(({ slug, title, description, icon, tone, level, createdAt }) => {
              const age = now - Date.parse(createdAt);
              return (
                <CatalogCard
                  key={slug}
                  href={`/games/${slug}`}
                  title={title}
                  description={description}
                  icon={icon}
                  tone={tone}
                  detail={level}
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
