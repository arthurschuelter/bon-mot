import styled, { css } from 'styled-components';

// Frame, headings, buttons, feedback and review list are shared with the other passé composé games.
export { Page, BackLink, Title, Lead, Steps, Actions, PrimaryButton, SecondaryLink, ProgressRow, ProgressLabel, Dots, Dot, Card, PromptLabel, Prompt, Feedback, Review, OutcomeTag } from '../passe-compose/PasseComposeGame.styles';

const focusRing = css`
  &:focus-visible {
    outline: 2px solid #536b50;
    outline-offset: 2px;
  }
`;

export const Options = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 22px;
  padding-top: 22px;
  border-top: 1px solid #e9e8e0;
`;

export const OptionButton = styled.button<{ $selected: boolean; $correct: boolean }>`
  min-height: 46px;
  padding: 9px 20px;
  border: 1px solid ${({ $selected, $correct }) => ($correct ? '#536b50' : $selected ? '#a8654e' : '#cfd2c5')};
  border-radius: 8px;
  background: ${({ $selected, $correct }) => ($correct ? '#eef3ea' : $selected ? '#f8eee8' : '#f9f8f3')};
  color: #252923;
  font-family: var(--serif);
  font-size: 21px;
  cursor: pointer;
  transition: border-color 160ms ease, background 160ms ease, transform 160ms ease;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    border-color: #a8654e;
  }

  &:disabled {
    cursor: default;
  }

  ${focusRing}
`;
