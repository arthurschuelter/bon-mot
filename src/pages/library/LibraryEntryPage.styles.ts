import styled from 'styled-components';

export const EntryIntro = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(260px, .75fr);
  gap: clamp(24px, 4vw, 56px);
  align-items: end;
  padding: clamp(32px, 5vw, 54px) 0 34px;
  border-bottom: 1px solid var(--line);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    align-items: start;
  }
`;

export const IntroCopy = styled.div`
  h1 {
    max-width: 680px;
    margin: 14px 0;
    font-size: clamp(40px, 5.4vw, 58px);
    font-weight: 500;
    letter-spacing: -.04em;
    line-height: 1.05;
  }

  p {
    max-width: 560px;
    margin: 0;
    color: #6f746a;
    font-size: 15px;
    line-height: 1.7;
  }
`;

export const EntryMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

export const Level = styled.span`
  padding: 4px 8px;
  border: 1px solid #d9dccf;
  border-radius: 20px;
  background: #f7f6f0;
  color: #7c8c76;
  font: 8px var(--mono);
  letter-spacing: .6px;
`;

export const PatternCard = styled.div`
  padding: 20px 21px;
  border: 1px solid #e2e5d8;
  border-radius: 12px;
  background: #f7f6f0;
`;

export const PatternLabel = styled.span`
  display: block;
  margin-bottom: 10px;
  color: #a5a79f;
  font: 8px var(--mono);
  letter-spacing: .8px;
  text-transform: uppercase;
`;

export const Pattern = styled.p`
  margin: 0;
  color: #455a43;
  font: 500 16px/1.6 var(--mono);
`;

export const EntryBody = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(280px, .8fr);
  gap: 16px;
  padding: 28px 0 24px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const PointsPanel = styled.section`
  padding: 22px 23px;
  border: 1px solid #e8e7df;
  border-radius: 12px;
  background: #fffefa;
`;

export const PanelLabel = styled.h2`
  margin: 0 0 16px;
  color: #9a9d93;
  font: 8px var(--mono);
  letter-spacing: .8px;
  text-transform: uppercase;
`;

export const Points = styled.ol`
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const Point = styled.li`
  display: flex;
  gap: 12px;
  padding-top: 14px;
  border-top: 1px solid #f0efe9;
  color: #5f655b;
  font-size: 14px;
  line-height: 1.65;

  &:first-child {
    padding-top: 0;
    border-top: 0;
  }
`;

export const PointNumber = styled.span`
  flex: none;
  padding-top: 2px;
  color: #af7959;
  font: 9px var(--mono);
  letter-spacing: .5px;
`;

export const SideColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const ExampleCard = styled.section`
  padding: 20px 21px;
  border: 1px solid #e8e7df;
  border-radius: 12px;
  background: #fffefa;
`;

export const Example = styled.blockquote`
  margin: 0;
  padding-left: 14px;
  border-left: 2px solid #d3dccb;
  color: #455a43;
  font: italic 21px/1.5 var(--serif);
`;

export const Translation = styled.p`
  margin: 12px 0 0 16px;
  color: #92958c;
  font-size: 12px;
  line-height: 1.6;
`;

export const TipCard = styled.aside`
  padding: 18px 20px;
  border: 1px solid #eddfd4;
  border-radius: 12px;
  background: #faf4ee;

  p {
    margin: 0;
    color: #7a6658;
    font-size: 13px;
    line-height: 1.65;
  }
`;

export const TipLabel = styled.span`
  display: block;
  margin-bottom: 8px;
  color: #a5684e;
  font: 8px var(--mono);
  letter-spacing: .8px;
  text-transform: uppercase;
`;

export const PracticeCard = styled.section`
  padding: 20px 21px;
  border: 1px solid #dbe2d2;
  border-radius: 12px;
  background: #eef1e9;

  p {
    margin: 0 0 14px;
    color: #5f6c5b;
    font-size: 13px;
    line-height: 1.6;
  }
`;

export const PracticeLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 18px;
  border-radius: 8px;
  background: #536b50;
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  transition: background 160ms ease;

  &:hover {
    background: #475d44;
  }

  &:focus-visible {
    outline: 2px solid #536b50;
    outline-offset: 3px;
  }
`;

export const Theory = styled.section`
  padding: 34px 0 10px;
  border-top: 1px solid var(--line);
`;

export const TheoryEyebrow = styled.h2`
  margin: 0 0 18px;
  color: #9a9d93;
  font: 9px var(--mono);
  letter-spacing: .9px;
  text-transform: uppercase;
`;

export const TheorySections = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const TheorySection = styled.section`
  padding: 22px 23px 24px;
  border: 1px solid #e8e7df;
  border-radius: 12px;
  background: #fffefa;
`;

export const SectionTitle = styled.h3`
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin: 0 0 14px;
  color: #3e433b;
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -.2px;
`;

export const SectionNumber = styled.span`
  flex: none;
  color: #a8654e;
  font: 10px var(--mono);
  letter-spacing: 1px;
`;

export const BlockText = styled.p`
  margin: 0 0 12px;
  color: #5f655b;
  font-size: 14px;
  line-height: 1.7;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const BlockHeading = styled.h4`
  margin: 20px 0 10px;
  color: #3e433b;
  font-size: 14px;
  font-weight: 600;

  &:first-child {
    margin-top: 0;
  }
`;

export const BlockList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0 0 12px;
  padding-left: 18px;
  color: #5f655b;
  font-size: 14px;
  line-height: 1.65;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const TableWrap = styled.div`
  margin: 0 0 12px;
  overflow-x: auto;
  border: 1px solid #e9e8e0;
  border-radius: 8px;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const Table = styled.table`
  width: 100%;
  min-width: 420px;
  border-collapse: collapse;
  font-size: 13px;
  line-height: 1.55;

  th,
  td {
    padding: 10px 13px;
    border-bottom: 1px solid #f0efe9;
    text-align: left;
    vertical-align: top;
  }

  th {
    background: #f7f6f0;
    color: #6f7668;
    font: 9px var(--mono);
    letter-spacing: .7px;
    text-transform: uppercase;
  }

  tbody th {
    background: transparent;
    color: #3e433b;
    font: 500 13px var(--sans);
    letter-spacing: 0;
    text-transform: none;
  }

  td {
    color: #5f655b;
  }

  td:first-child {
    color: #3e433b;
  }

  tr:last-child th,
  tr:last-child td {
    border-bottom: 0;
  }
`;

export const ExampleList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0 0 12px;
  padding: 0;
  list-style: none;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const ExampleItem = styled.li`
  padding: 1px 0 1px 14px;
  border-left: 2px solid #d3dccb;
`;

export const ExampleFrench = styled.span`
  display: block;
  color: #455a43;
  font: italic 17px/1.5 var(--serif);
`;

export const ExampleTranslation = styled.span`
  display: block;
  margin-top: 2px;
  color: #92958c;
  font-size: 12px;
  line-height: 1.55;
`;

export const FooterNav = styled.div`
  padding: 0 0 36px;
`;

export const BackLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #4f674d;
  font-size: 11px;
  font-weight: 600;

  &:focus-visible {
    outline: 2px solid #536b50;
    outline-offset: 3px;
  }
`;
