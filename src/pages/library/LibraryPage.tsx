import * as C from '../../components/Catalog.styles';
import { GameIcon } from '../../components/CatalogCard.styles';
import Icon from '../../components/Icon';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import * as L from '../../components/Layout.styles';
import Sidebar from '../../components/Sidebar';
import { topicPath, topics } from '../../data/topics';
import { useI18n } from '../../i18n';
import * as S from './LibraryPage.styles';

export default function LibraryPage() {
  const { copy } = useI18n();

  return (
    <L.AppShell>
      <Sidebar />
      <L.MainContent>
        <L.Topbar>
          <L.Breadcrumb as="nav" aria-label={copy.common.breadcrumb}>
            <a href="/">{copy.common.practiceRoom}</a><span aria-hidden="true">/</span><strong aria-current="page">{copy.library.breadcrumbPage}</strong>
          </L.Breadcrumb>
          <LanguageSwitcher />
        </L.Topbar>
        <S.LibraryIntro aria-labelledby="library-title">
          <L.Eyebrow><L.EyebrowLine />{copy.library.eyebrow}</L.Eyebrow>
          <h1 id="library-title">{copy.library.titleLead} <em>{copy.library.titleEmphasis}</em></h1>
          <p>{copy.library.lead}</p>
        </S.LibraryIntro>
        <C.GamesSection aria-labelledby="library-heading">
          <C.SectionHeading><h2 id="library-heading">{copy.library.sectionLead} <em>{copy.library.sectionEmphasis}</em></h2></C.SectionHeading>
          <S.LibraryGrid>
            {topics.map(({ slug, icon, tone, category }) => {
              const entry = copy.library.entries[slug];
              return (
                <S.LibraryCard key={slug} href={topicPath(slug)} aria-label={copy.library.openEntry(entry.title)}>
                  <S.CardTop>
                    <GameIcon $tone={tone}><Icon name={icon} size={20} /></GameIcon>
                    <S.Level>{entry.level}</S.Level>
                  </S.CardTop>
                  <S.Category>{copy.catalog.categories[category]}</S.Category>
                  <S.Title>{entry.title}</S.Title>
                  <S.Summary>{entry.summary}</S.Summary>
                  <S.Example>{entry.example}</S.Example>
                  <S.CardBottom>
                    <S.Practice>{copy.library.practiceLabel(entry.title)} <Icon name="arrow" size={14} /></S.Practice>
                  </S.CardBottom>
                </S.LibraryCard>
              );
            })}
          </S.LibraryGrid>
        </C.GamesSection>
      </L.MainContent>
    </L.AppShell>
  );
}
