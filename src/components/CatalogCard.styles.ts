import styled from 'styled-components';
import type { GameTone } from '../data/games';

const toneColors: Record<GameTone, { background: string; color: string }> = {
  'tone-peach': { background: '#f5e8de', color: '#aa7659' },
  'tone-lilac': { background: '#ece9f1', color: '#817795' },
  'tone-mint': { background: '#e6eee3', color: '#71846a' },
  'tone-blue': { background: '#e5edf0', color: '#66808a' },
  'tone-yellow': { background: '#f3eedc', color: '#9b8753' },
  'tone-rose': { background: '#f3e7e5', color: '#ac756c' }
};

export const Card = styled.a`
  min-height: 186px;
  padding: 15px 16px 13px;
  border: 1px solid #e8e7df;
  border-radius: 10px;
  background: #fffefa;
  display: flex;
  flex-direction: column;
  transition: transform .18s ease, border-color .18s ease, box-shadow .18s ease;

  &:hover {
    transform: translateY(-3px);
    border-color: #c9d1c3;
    box-shadow: 0 10px 24px #33351b0a;
  }

  &:focus-visible {
    outline: 2px solid var(--green);
    outline-offset: 2px;
  }

  @media (max-width: 700px) {
    min-height: 174px;
  }
`;

export const CardTopline = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const GameIcon = styled.span<{ $tone: GameTone }>`
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border-radius: 9px;
  background: ${({ $tone }: { $tone: GameTone }) => toneColors[$tone].background};
  color: ${({ $tone }: { $tone: GameTone }) => toneColors[$tone].color};
`;

export const NewBadge = styled.span`
  padding: 4px 7px;
  border-radius: 20px;
  background: #e6eee3;
  color: #536b50;
  font: 600 9px var(--sans);
`;

export const GameCopy = styled.div`
  margin: 14px 0 12px;
`;

export const GameCategory = styled.span`
  color: #9a9d93;
  font: 8px var(--mono);
  text-transform: uppercase;
  letter-spacing: .8px;
`;

export const GameTitle = styled.h3`
  margin: 5px 0 5px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -.2px;
`;

export const GameDescription = styled.p`
  margin: 0;
  color: #92958c;
  font-size: 10px;
  line-height: 1.55;
`;

export const CardBottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 9px;
  border-top: 1px solid #f0efe9;
`;

export const GameLevel = styled.span`
  color: #a5a79f;
  font: 8px var(--mono);
  letter-spacing: .4px;
`;

export const CardArrow = styled.span`
  color: #71836c;
`;
