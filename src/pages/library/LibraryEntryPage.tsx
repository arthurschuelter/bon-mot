import { GameIcon } from '../../components/CatalogCard.styles';
import Icon from '../../components/Icon';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import * as L from '../../components/Layout.styles';
import Sidebar from '../../components/Sidebar';
import { topicPath } from '../../data/topics';
import type { Topic } from '../../data/topics';
import { useI18n } from '../../i18n';
import type { LibraryBlock } from '../../i18n/types';
import * as S from './LibraryEntryPage.styles';

function Block({ block }: { block: LibraryBlock }) {
  switch (block.type) {
    case 'paragraph':
      return <S.BlockText>{block.text}</S.BlockText>;
    case 'heading':
      return <S.BlockHeading>{block.text}</S.BlockHeading>;
    case 'list':
      return (
        <S.BlockList>
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </S.BlockList>
      );
    case 'table':
      return (
        <S.TableWrap>
          <S.Table>
            <thead>
              <tr>{block.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join('|')}>
                  {row.map((cell, index) => index === 0
                    ? <th key={cell} scope="row">{cell}</th>
                    : <td key={`${cell}-${index}`}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </S.Table>
        </S.TableWrap>
      );
    case 'examples':
      return (
        <S.ExampleList>
          {block.items.map((item) => (
            <S.ExampleItem key={item.french}>
              <S.ExampleFrench>{item.french}</S.ExampleFrench>
              <S.ExampleTranslation>{item.translation}</S.ExampleTranslation>
            </S.ExampleItem>
          ))}
        </S.ExampleList>
      );
  }
}

export default function LibraryEntryPage({ topic }: { topic: Topic }) {
  const { copy } = useI18n();
  const entry = copy.library.entries[topic.slug];
  const detail = copy.library.detail;

  return (
    <L.AppShell>
      <Sidebar />
      <L.MainContent>
        <L.Topbar>
          <L.Breadcrumb as="nav" aria-label={copy.common.breadcrumb}>
            <a href="/">{copy.common.practiceRoom}</a><span aria-hidden="true">/</span>
            <a href="/library">{copy.sidebar.grammarLibrary}</a><span aria-hidden="true">/</span>
            <strong aria-current="page">{entry.title}</strong>
          </L.Breadcrumb>
          <LanguageSwitcher />
        </L.Topbar>
        <S.EntryIntro aria-labelledby="entry-title">
          <S.IntroCopy>
            <S.EntryMeta>
              <GameIcon $tone={topic.tone}><Icon name={topic.icon} size={20} /></GameIcon>
              <L.Eyebrow><L.EyebrowLine />{copy.catalog.categories[topic.category]}</L.Eyebrow>
              <S.Level>{entry.level}</S.Level>
            </S.EntryMeta>
            <h1 id="entry-title">{entry.title}</h1>
            <p>{entry.summary}</p>
          </S.IntroCopy>
          <S.PatternCard>
            <S.PatternLabel>{detail.patternLabel}</S.PatternLabel>
            <S.Pattern>{entry.pattern}</S.Pattern>
          </S.PatternCard>
        </S.EntryIntro>
        <S.EntryBody>
          <S.PointsPanel aria-labelledby="entry-points-title">
            <S.PanelLabel id="entry-points-title">{detail.pointsLabel}</S.PanelLabel>
            <S.Points>
              {entry.points.map((point, index) => (
                <S.Point key={point}>
                  <S.PointNumber>{String(index + 1).padStart(2, '0')}</S.PointNumber>
                  <span>{point}</span>
                </S.Point>
              ))}
            </S.Points>
          </S.PointsPanel>
          <S.SideColumn>
            <S.ExampleCard aria-labelledby="entry-example-title">
              <S.PanelLabel id="entry-example-title">{detail.exampleLabel}</S.PanelLabel>
              <S.Example>{entry.example}</S.Example>
              <S.Translation>{entry.exampleTranslation}</S.Translation>
            </S.ExampleCard>
            <S.TipCard>
              <S.TipLabel>{detail.tipLabel}</S.TipLabel>
              <p>{entry.tip}</p>
            </S.TipCard>
            <S.PracticeCard aria-labelledby="entry-practice-title">
              <S.PanelLabel id="entry-practice-title">{detail.practiceCta(entry.title)}</S.PanelLabel>
              <p>{detail.practiceLead}</p>
              <S.PracticeLink href={topicPath(topic.slug)}>
                {detail.practiceCta(entry.title)} <Icon name="arrow" size={14} />
              </S.PracticeLink>
            </S.PracticeCard>
          </S.SideColumn>
        </S.EntryBody>
        {entry.theory && (
          <S.Theory aria-labelledby="entry-theory-title">
            <S.TheoryEyebrow id="entry-theory-title">{detail.theoryLabel}</S.TheoryEyebrow>
            <S.TheorySections>
              {entry.theory.map((section, index) => (
                <S.TheorySection key={section.id} aria-labelledby={`${section.id}-title`}>
                  <S.SectionTitle id={`${section.id}-title`}>
                    <S.SectionNumber>{String(index + 1).padStart(2, '0')}</S.SectionNumber>
                    {section.title}
                  </S.SectionTitle>
                  {section.blocks.map((block, blockIndex) => <Block key={`${section.id}-${blockIndex}`} block={block} />)}
                </S.TheorySection>
              ))}
            </S.TheorySections>
          </S.Theory>
        )}
        <S.FooterNav>
          <S.BackLink href="/library">← {detail.backToLibrary}</S.BackLink>
        </S.FooterNav>
      </L.MainContent>
    </L.AppShell>
  );
}
