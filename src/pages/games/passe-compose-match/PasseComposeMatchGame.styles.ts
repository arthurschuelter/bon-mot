import styled, { css } from 'styled-components';

// Page frame, headings, buttons, feedback and review list are shared with the sentence builder.
export { Page, BackLink, Title, Lead, Steps, Actions, PrimaryButton, SecondaryLink, ProgressLabel, Card, Feedback, Review, OutcomeTag } from '../passe-compose/PasseComposeGame.styles';

const focusRing = css`
  &:focus-visible {
    outline: 2px solid #536b50;
    outline-offset: 2px;
  }
`;

export const BankWrap = styled.div`
  position: sticky;
  top: 0;
  z-index: 2;
  margin: 0 -32px;
  padding: 16px 32px 18px;
  border-bottom: 1px solid #e9e8e0;
  background: #fffefa;

  @media (max-width: 700px) {
    margin: 0 -18px;
    padding: 14px 18px 16px;
  }
`;

export const BankHeader = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
  color: #858a80;
  font-size: 13px;
`;

export const Bank = styled.div<{ $over: boolean }>`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-height: 46px;
  padding: 6px;
  border: 1px dashed ${({ $over }) => ($over ? '#a8654e' : 'transparent')};
  border-radius: 10px;
  transition: border-color 120ms ease;
`;

export const BankEmpty = styled.span`
  align-self: center;
  padding: 0 8px;
  color: #a0a398;
  font-size: 13px;
`;

const tileBase = css`
  min-height: 42px;
  padding: 6px 14px;
  border-radius: 8px;
  color: #252923;
  font-family: var(--serif);
  font-size: 18px;
  white-space: nowrap;
  touch-action: none;
  user-select: none;
`;

export const WordTile = styled.button<{ $selected: boolean; $lifted: boolean }>`
  ${tileBase}
  border: 1px solid ${({ $selected }) => ($selected ? '#536b50' : '#e0dfd6')};
  background: ${({ $selected }) => ($selected ? '#eef3ea' : '#f9f8f3')};
  box-shadow: ${({ $selected }) => ($selected ? 'inset 0 -2px 0 #536b50' : 'none')};
  opacity: ${({ $lifted }) => ($lifted ? 0.35 : 1)};
  cursor: grab;
  transition: transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease;

  &:hover {
    transform: translateY(-2px);
    border-color: #c9d1c3;
  }

  ${focusRing}
`;

export const Ghost = styled.div`
  ${tileBase}
  position: fixed;
  z-index: 50;
  border: 1px solid #536b50;
  background: #fffefa;
  box-shadow: 0 10px 24px #33351b1f;
  pointer-events: none;
  transform: rotate(-2deg);
  cursor: grabbing;
`;

export const Phrases = styled.ol`
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const Phrase = styled.li`
  display: grid;
  grid-template-columns: 28px 1fr;
  gap: 4px 12px;
  padding: 18px 0;
  border-bottom: 1px solid #e9e8e0;

  &:last-child {
    border-bottom: 0;
  }
`;

export const PhraseNumber = styled.span`
  padding-top: 10px;
  color: #a8654e;
  font: 10px var(--mono);
  letter-spacing: 1px;
`;

export const PhraseLine = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-family: var(--serif);
  font-size: 21px;
  line-height: 1.4;
`;

export const PhraseHelp = styled.p`
  grid-column: 2;
  margin: 2px 0 0;
  color: #858a80;
  font-size: 13px;
  line-height: 1.5;

  strong {
    color: #a8654e;
    font-weight: 500;
  }
`;

export type BlankState = 'empty' | 'filled' | 'over' | 'hint' | 'correct' | 'revealed';
const blankTones: Record<BlankState, { border: string; background: string }> = {
  empty: { border: '1px dashed #cfd2c5', background: 'transparent' },
  filled: { border: '1px solid #c9d1c3', background: '#f6f6ef' },
  over: { border: '1px dashed #a8654e', background: '#f8eee8' },
  hint: { border: '1px dashed #d9b9aa', background: '#fbf4f0' },
  correct: { border: '1px solid #9fb39a', background: '#eef3ea' },
  revealed: { border: '1px solid #e2e1d8', background: '#f4f4ed' }
};

export const Blank = styled.button<{ $state: BlankState; $lifted: boolean }>`
  ${tileBase}
  min-width: 150px;
  opacity: ${({ $lifted }) => ($lifted ? 0.45 : 1)};
  border: ${({ $state }: { $state: BlankState }) => blankTones[$state].border};
  background: ${({ $state }: { $state: BlankState }) => blankTones[$state].background};
  cursor: ${({ $state }) => ($state === 'filled' ? 'grab' : 'pointer')};
  transition: border-color 120ms ease, background 120ms ease;

  &:disabled {
    cursor: default;
  }

  small {
    color: #a0a398;
    font: 9px var(--mono);
    letter-spacing: 0.8px;
    text-transform: uppercase;
  }

  ${focusRing}
`;

export const Mark = styled.span`
  margin-left: 6px;
  font-size: 12px;
`;
