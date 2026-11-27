import { useState } from 'react';
import '../../App.css';
import CatalogCard from '../../components/CatalogCard';
import Icon from '../../components/Icon';
import Sidebar from '../../components/Sidebar';
import { games } from '../../data/games';
import { topicPath, topics } from '../../data/topics';
import * as S from './HomePage.styles';

const categories = ['All topics', ...Array.from(new Set(topics.map(topic => topic.category)))] as const;

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<typeof categories[number]>('All topics');
  const visibleTopics = topics.filter(topic => selectedCategory === 'All topics' || topic.category === selectedCategory);

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <header className="topbar"><div className="breadcrumb">YOUR SPACE <span>/</span> <strong>PRACTICE ROOM</strong></div><div className="topbar-right"><span className="today-label">A fresh start, every day</span><span className="sun-mark">☼</span></div></header>
        <section className="welcome-section">
          <div className="welcome-text"><div className="eyebrow"><span className="eyebrow-line" /> VOTRE ATELIER DE FRANÇAIS</div><h1>Make French<br/><em>second nature.</em></h1><p>Pick a French grammar topic and practice it with a short game.</p><a className="text-link" href="#topics">Browse topics <Icon name="arrow" size={16}/></a></div>
          <div className="hero-art" aria-label="French practice illustration"><div className="art-sun"/><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-paper paper-back"/><div className="art-paper paper-front"><div className="paper-line short"/><div className="paper-word">le temps</div><div className="paper-line"/><div className="paper-line mid"/><div className="paper-stamp">FR</div></div><span className="art-spark spark-a">✳</span><span className="art-spark spark-b">✦</span><span className="art-caption">un peu chaque jour</span></div>
        </section>
        <section className="games-section" id="topics" aria-labelledby="topics-heading">
          <div className="section-heading"><h2 id="topics-heading">Choose a <em>topic.</em></h2></div>
          <div className="filter-row" role="group" aria-label="Topic categories">
            {categories.map(category => (
              <S.FilterChip
                key={category}
                type="button"
                $selected={selectedCategory === category}
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
                {category === 'All topics' && <span className="chip-count">{topics.length}</span>}
              </S.FilterChip>
            ))}
          </div>
          <div className="games-grid">
            {visibleTopics.map(({ slug, ...topic }) => {
              const count = games.filter(game => game.topicSlug === slug).length;
              return <CatalogCard key={slug} {...topic} href={topicPath(slug)} detail={`${count} ${count === 1 ? 'game' : 'games'}`} />;
            })}
          </div>
        </section>
        <footer className="page-footer"><span>Made for the love of <em>les mots.</em></span><span><Icon name="check" size={15}/> Your progress, at your pace</span></footer>
      </main>
    </div>
  );
}
