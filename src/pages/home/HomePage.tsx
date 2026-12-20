import { useState } from 'react';
import '../../App.css';
import CatalogCard from '../../components/CatalogCard';
import Icon from '../../components/Icon';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import Sidebar from '../../components/Sidebar';
import { games } from '../../data/games';
import { topicPath, topics } from '../../data/topics';
import type { TopicCategory } from '../../data/topics';
import { useI18n } from '../../i18n';
import * as S from './HomePage.styles';

type CategoryFilter = TopicCategory | 'all';

const categories: CategoryFilter[] = ['all', ...Array.from(new Set(topics.map(topic => topic.category)))];

export default function HomePage() {
  const { copy } = useI18n();
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const visibleTopics = topics.filter(topic => selectedCategory === 'all' || topic.category === selectedCategory);

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">{copy.home.breadcrumbSection} <span>/</span> <strong>{copy.home.breadcrumbPage}</strong></div>
          <div className="topbar-tools">
            <span className="today-label">{copy.home.dailyNote}</span>
            <LanguageSwitcher />
            <span className="sun-mark">☼</span>
          </div>
        </header>
        <section className="welcome-section">
          <div className="welcome-text">
            <div className="eyebrow">
              <span className="eyebrow-line" /> 
              {copy.home.eyebrow}
            </div>
            <h1>
              {copy.home.titleLead}
              <br/>
              <em>{copy.home.titleEmphasis}</em>
            </h1>
            {/* <p>{copy.home.description}</p> */}
            {/* <a className="text-link" href="#topics">{copy.home.browseTopics} <Icon name="arrow" size={16}/></a> */}
          </div>
          <div className="hero-art" aria-label={copy.home.heroLabel}><div className="art-sun"/><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-paper paper-back"/><div className="art-paper paper-front"><div className="paper-line short"/><div className="paper-word">le temps</div><div className="paper-line"/><div className="paper-line mid"/><div className="paper-stamp">FR</div></div><span className="art-spark spark-a">✳</span><span className="art-spark spark-b">✦</span><span className="art-caption">un peu chaque jour</span></div>
        </section>
        <section className="games-section" id="topics" aria-labelledby="topics-heading">
          <div className="section-heading"><h2 id="topics-heading">{copy.home.chooseLead} <em>{copy.home.chooseEmphasis}</em></h2></div>
          <div className="filter-row" role="group" aria-label={copy.home.categoriesLabel}>
            {categories.map(category => (
              <S.FilterChip
                key={category}
                type="button"
                $selected={selectedCategory === category}
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {copy.catalog.categories[category]}
                {category === 'all' && <span className="chip-count">{topics.length}</span>}
              </S.FilterChip>
            ))}
          </div>
          <div className="games-grid">
            {visibleTopics.map(({ slug, icon, tone }) => {
              const topicCopy = copy.catalog.topics[slug];
              const count = games.filter(game => game.topicSlug === slug).length;
              return <CatalogCard key={slug} href={topicPath(slug)} title={topicCopy.title} description={topicCopy.description} icon={icon} tone={tone} detail={copy.home.topicCount(count)} />;
            })}
          </div>
        </section>
        <footer className="page-footer"><span>{copy.home.footerMade} <em>{copy.home.footerEmphasis}</em></span><span><Icon name="check" size={15}/> {copy.home.footerProgress}</span></footer>
      </main>
    </div>
  );
}
