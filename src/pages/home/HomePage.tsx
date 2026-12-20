import { useState } from 'react';
import * as C from '../../components/Catalog.styles';
import CatalogCard from '../../components/CatalogCard';
import Icon from '../../components/Icon';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import * as L from '../../components/Layout.styles';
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
    <L.AppShell>
      <Sidebar />
      <L.MainContent>
        <L.Topbar>
          <L.Breadcrumb>{copy.home.breadcrumbSection} <span>/</span> <strong>{copy.home.breadcrumbPage}</strong></L.Breadcrumb>
          <L.TopbarTools>
            <L.TodayLabel>{copy.home.dailyNote}</L.TodayLabel>
            <LanguageSwitcher />
            <L.SunMark>☼</L.SunMark>
          </L.TopbarTools>
        </L.Topbar>
        <S.WelcomeSection>
          <S.WelcomeText>
            <L.Eyebrow>
              <L.EyebrowLine />
              {copy.home.eyebrow}
            </L.Eyebrow>
            <h1>
              {copy.home.titleLead}
              <br/>
              <em>{copy.home.titleEmphasis}</em>
            </h1>
            {/* <p>{copy.home.description}</p> */}
            {/* <S.TextLink href="#topics">{copy.home.browseTopics} <Icon name="arrow" size={16}/></S.TextLink> */}
          </S.WelcomeText>
          <S.HeroArt aria-label={copy.home.heroLabel}>
            <S.ArtSun />
            <S.ArtOrbit />
            <S.OrbitTwo />
            <S.PaperBack />
            <S.PaperFront>
              <S.PaperLineShort />
              <S.PaperWord>le temps</S.PaperWord>
              <S.PaperLine />
              <S.PaperLineMid />
              <S.PaperStamp>FR</S.PaperStamp>
            </S.PaperFront>
            <S.SparkA>✳</S.SparkA>
            <S.SparkB>✦</S.SparkB>
            <S.ArtCaption>un peu chaque jour</S.ArtCaption>
          </S.HeroArt>
        </S.WelcomeSection>
        <C.GamesSection id="topics" aria-labelledby="topics-heading">
          <C.SectionHeading><h2 id="topics-heading">{copy.home.chooseLead} <em>{copy.home.chooseEmphasis}</em></h2></C.SectionHeading>
          <C.FilterRow role="group" aria-label={copy.home.categoriesLabel}>
            {categories.map(category => (
              <C.FilterChip
                key={category}
                type="button"
                $selected={selectedCategory === category}
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {copy.catalog.categories[category]}
                {category === 'all' && <C.ChipCount>{topics.length}</C.ChipCount>}
              </C.FilterChip>
            ))}
          </C.FilterRow>
          <C.GamesGrid>
            {visibleTopics.map(({ slug, icon, tone }) => {
              const topicCopy = copy.catalog.topics[slug];
              const count = games.filter(game => game.topicSlug === slug).length;
              return <CatalogCard key={slug} href={topicPath(slug)} title={topicCopy.title} description={topicCopy.description} icon={icon} tone={tone} detail={copy.home.topicCount(count)} />;
            })}
          </C.GamesGrid>
        </C.GamesSection>
        <S.PageFooter><span>{copy.home.footerMade} <em>{copy.home.footerEmphasis}</em></span><span><Icon name="check" size={15}/> {copy.home.footerProgress}</span></S.PageFooter>
      </L.MainContent>
    </L.AppShell>
  );
}
