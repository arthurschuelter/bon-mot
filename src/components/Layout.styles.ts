import styled from 'styled-components';

export const AppShell = styled.div`
  min-height: 100vh;
`;

export const MainContent = styled.main`
  max-width: 1480px;
  margin-left: 244px;
  padding: 0 6.1%;
  transition: margin-left .2s ease;

  html.sidebar-collapsed & {
    margin-left: 76px;
  }

  @media (max-width: 1050px) {
    margin-left: 205px;
    padding: 0 4%;
  }

  @media (max-width: 700px) {
    margin: 0;
    padding: 0 20px;

    html.sidebar-collapsed & {
      margin: 0;
      padding: 0 20px;
    }
  }
`;

export const Topbar = styled.header`
  height: 66px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--line);

  @media (max-width: 700px) {
    height: 52px;
  }
`;

export const Breadcrumb = styled.div`
  font: 9px var(--mono);
  letter-spacing: .8px;
  color: #a0a398;

  span {
    margin: 0 9px;
    color: #c4c5bb;
  }

  strong {
    color: #697164;
    font-weight: 500;
  }
`;

export const TopbarTools = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: #9a9e94;
  font: 10px var(--mono);

  @media (max-width: 700px) {
    gap: 8px;
  }
`;

export const TodayLabel = styled.span`
  @media (max-width: 700px) {
    display: none;
  }
`;

export const SunMark = styled.span`
  font-size: 19px;
  color: #b98a59;
`;

export const Eyebrow = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
  color: #888e80;
  font: 9px var(--mono);
  letter-spacing: 1px;
`;

export const EyebrowLine = styled.span`
  width: 19px;
  height: 1px;
  background: #af7959;
`;
