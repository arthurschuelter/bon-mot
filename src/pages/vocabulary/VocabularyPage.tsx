import * as C from '../../components/Catalog.styles';
import { GameIcon } from '../../components/CatalogCard.styles';
import Icon from '../../components/Icon';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import * as L from '../../components/Layout.styles';
import Sidebar from '../../components/Sidebar';
import { vocabularyCategories, vocabularyCategoryPath } from '../../data/vocabulary';
import { useI18n } from '../../i18n';
import * as S from './VocabularyPage.styles';

export default function VocabularyPage() {
  const { copy } = useI18n();

  return (
    <L.AppShell>
      <Sidebar />
      <L.MainContent>
        <L.Topbar>
          <L.Breadcrumb as="nav" aria-label={copy.common.breadcrumb}>
            <a href="/">{copy.common.practiceRoom}</a><span aria-hidden="true">/</span><strong aria-current="page">{copy.vocabulary.breadcrumbPage}</strong>
          </L.Breadcrumb>
          <LanguageSwitcher />
        </L.Topbar>
        <S.VocabularyIntro aria-labelledby="vocabulary-title">
          <L.Eyebrow><L.EyebrowLine />{copy.vocabulary.eyebrow}</L.Eyebrow>
          <h1 id="vocabulary-title">{copy.vocabulary.titleLead} <em>{copy.vocabulary.titleEmphasis}</em></h1>
          <p>{copy.vocabulary.lead}</p>
        </S.VocabularyIntro>
        <C.GamesSection aria-labelledby="vocabulary-heading">
          <C.SectionHeading><h2 id="vocabulary-heading">{copy.vocabulary.sectionLead} <em>{copy.vocabulary.sectionEmphasis}</em></h2></C.SectionHeading>
          <S.VocabularyGrid>
            {vocabularyCategories.map(({ slug, icon, tone }) => {
              const category = copy.vocabulary.categories[slug];
              return (
                <S.VocabularyCard key={slug} href={vocabularyCategoryPath(slug)} aria-label={copy.vocabulary.openCategory(category.title)}>
                  <S.CardTop>
                    <GameIcon $tone={tone}><Icon name={icon} size={20} /></GameIcon>
                  </S.CardTop>
                  <S.Title>{category.title}</S.Title>
                  <S.Summary>{category.description}</S.Summary>
                  <S.CardBottom>
                    <S.Explore>{copy.vocabulary.openCategory(category.title)} <Icon name="arrow" size={14} /></S.Explore>
                  </S.CardBottom>
                </S.VocabularyCard>
              );
            })}
          </S.VocabularyGrid>
        </C.GamesSection>
      </L.MainContent>
    </L.AppShell>
  );
}
