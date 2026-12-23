import styled, { css } from 'styled-components';

// Frame, headings, buttons, feedback and review list are shared with the other passé composé games.
export { Page, BackLink, Title, Lead, Steps, Actions, PrimaryButton, SecondaryLink, ProgressRow, ProgressLabel, Dots, Dot, Card, PromptLabel, Prompt, Feedback, Review, OutcomeTag } from '../passe-compose/PasseComposeGame.styles';

const focusRing = css`
  &:focus-visible {
    outline: 2px solid #536b50;
    outline-offset: 2px;
  }
`;

export const InputWrap = styled.div`
  margin-top: 22px;
  padding-top: 22px;
  border-top: 1px solid #e9e8e0;
`;

export const AnswerInput = styled.input`
  width: 100%;
  min-height: 48px;
  padding: 10px 16px;
  border: 1px solid #c9d1c3;
  border-radius: 8px;
  background: #f6f6ef;
  color: #252923;
  font-family: var(--serif);
  font-size: 22px;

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
