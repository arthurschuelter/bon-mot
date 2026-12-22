import * as C from '../../components/Catalog.styles';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import * as L from '../../components/Layout.styles';
import Sidebar from '../../components/Sidebar';
import type { VocabularyCategory } from '../../data/vocabulary';
import { useI18n } from '../../i18n';
import * as S from './VocabularyPage.styles';

export default function VocabularyCategoryPage({ category }: { category: VocabularyCategory }) {
  const { copy } = useI18n();
  const categoryCopy = copy.vocabulary.categories[category.slug];

  return (
    <L.AppShell>
      <Sidebar />
      <L.MainContent>
        <L.Topbar>
          <L.Breadcrumb as="nav" aria-label={copy.common.breadcrumb}>
            <a href="/">{copy.common.practiceRoom}</a><span aria-hidden="true">/</span>
            <a href="/vocabulary">{copy.sidebar.vocabulary}</a><span aria-hidden="true">/</span>
            <strong aria-current="page">{categoryCopy.title}</strong>
          </L.Breadcrumb>
          <LanguageSwitcher />
        </L.Topbar>
        <S.VocabularyIntro aria-labelledby="vocabulary-category-title">
          <L.Eyebrow><L.EyebrowLine />{copy.vocabulary.breadcrumbPage}</L.Eyebrow>
          <h1 id="vocabulary-category-title">{categoryCopy.title}</h1>
          <p>{categoryCopy.description}</p>
        </S.VocabularyIntro>
        <C.GamesSection aria-labelledby="vocabulary-empty-title">
          <S.EmptyPanel>
            <span>✳</span>
            <h2 id="vocabulary-empty-title">{copy.vocabulary.emptyTitle}</h2>
            <p>{copy.vocabulary.emptyText}</p>
            <S.BackLink href="/vocabulary">{copy.vocabulary.backToVocabulary}</S.BackLink>
          </S.EmptyPanel>
        </C.GamesSection>
      </L.MainContent>
    </L.AppShell>
  );
}
