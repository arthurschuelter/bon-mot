import styled from 'styled-components';
import { GamesGrid } from '../../components/Catalog.styles';
import { Eyebrow } from '../../components/Layout.styles';

export const TopicIntro = styled.section`
  padding: clamp(32px, 5vw, 54px) 0 32px;
  border-bottom: 1px solid var(--line);

  h1 {
    margin: 14px 0;
    font-size: clamp(36px, 5vw, 52px);
    font-weight: 500;
    letter-spacing: -.04em;
    line-height: 1.1;
  }

  p {
    max-width: 540px;
    margin: 0;
    color: #6f746a;
    font-size: 15px;
    line-height: 1.7;
  }
`;

export const TopicEyebrow = styled(Eyebrow)`
  text-transform: uppercase;
`;

export const TopicGamesGrid = styled(GamesGrid)`
  margin-top: 18px;
`;
