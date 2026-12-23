import styled, { css } from 'styled-components';

// Frame, headings, buttons, feedback and review list are shared with the other passé composé games.
export { Page, BackLink, Title, Lead, Steps, Actions, PrimaryButton, SecondaryLink, ProgressRow, ProgressLabel, Dots, Dot, Card, PromptLabel, Prompt, Feedback, Review, OutcomeTag } from '../passe-compose/PasseComposeGame.styles';

const focusRing = css`
  &:focus-visible {
    outline: 2px solid #536b50;
    outline-offset: 2px;
  }
`;

export const Sentence = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
  margin: 0;
  padding: 22px 0;
  border-top: 1px solid #e9e8e0;
  border-bottom: 1px solid #e9e8e0;
  font-family: var(--serif);
  font-size: 24px;
  line-height: 1.4;
`;

export const BlankInput = styled.input`
  flex: 1 1 190px;
  min-width: 150px;
  max-width: 340px;
  min-height: 44px;
  padding: 4px 14px;
  border: 1px solid #c9d1c3;
  border-radius: 8px;
  background: #f6f6ef;
  color: #252923;
  font-family: var(--serif);
  font-size: 22px;
  text-align: center;

  &::placeholder {
    color: #a0a398;
    font: 10px var(--mono);
    letter-spacing: .6px;
  }

  &:disabled {
    border-color: #9fb39a;
    background: #eef3ea;
    color: #455a43;
  }

  ${focusRing}
`;

export const Note = styled.p`
  margin: 12px 0 0;
  color: #8a6a2e;
  font-size: 13px;
  line-height: 1.5;
`;
