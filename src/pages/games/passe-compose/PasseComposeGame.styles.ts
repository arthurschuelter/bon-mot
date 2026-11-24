import styled, { css } from 'styled-components';

const focusRing = css`
  &:focus-visible {
    outline: 2px solid #536b50;
    outline-offset: 2px;
  }
`;

export const Page = styled.div`
  max-width: 720px;
  margin: 0 auto;
  padding: 56px 0 80px;

  @media (max-width: 700px) {
    padding: 32px 0 56px;
  }
`;

export const BackLink = styled.a`
  color: #71836c;
  font-size: 12px;
  ${focusRing}
`;

export const Title = styled.h1`
  margin: 18px 0 14px;
  font-size: clamp(36px, 4vw, 50px);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -2px;

  em {
    font-family: var(--serif);
    font-weight: 500;
    color: #60765a;
    letter-spacing: -1px;
  }
`;

export const Lead = styled.p`
  max-width: 560px;
  margin: 0;
  color: #6f746a;
  font-size: 15px;
  line-height: 1.7;

  em {
    font-family: var(--serif);
    color: #252923;
  }
`;

export const Steps = styled.ol`
  margin: 36px 0 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid #e9e8e0;

  li {
    display: flex;
    align-items: baseline;
    gap: 18px;
    padding: 15px 0;
    border-bottom: 1px solid #e9e8e0;
    font-size: 14px;
    color: #3e433b;
  }

  span {
    color: #a8654e;
    font: 10px var(--mono);
    letter-spacing: 1px;
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 28px;
`;

export const PrimaryButton = styled.button`
  padding: 11px 20px;
  border: 1px solid #536b50;
  border-radius: 8px;
  background: #536b50;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 160ms ease;

  &:hover:not(:disabled) {
    background: #475d44;
  }

  &:disabled {
    border-color: #d9dcd1;
    background: #eeeee6;
    color: #9a9e94;
    cursor: not-allowed;
  }

  ${focusRing}
`;

export const SecondaryLink = styled.a`
  padding: 11px 18px;
  border: 1px solid #e0dfd6;
  border-radius: 8px;
  color: #536b50;
  font-size: 14px;
  ${focusRing}
`;

export const ProgressRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
`;

export const ProgressLabel = styled.span`
  color: #7c8176;
  font: 10px var(--mono);
  letter-spacing: 1px;
  text-transform: uppercase;
`;

export const Dots = styled.div`
  display: flex;
  gap: 6px;
`;

export const Dot = styled.span<{ $state: 'done' | 'current' | 'todo' }>`
  height: 6px;
  width: ${({ $state }) => ($state === 'current' ? '20px' : '6px')};
  border-radius: 3px;
  background: ${({ $state }) => ($state === 'todo' ? '#e2e1d8' : $state === 'current' ? '#a8654e' : '#536b50')};
  transition: width 200ms ease;
`;

export const Card = styled.div`
  padding: 30px 32px 28px;
  border: 1px solid #e8e7df;
  border-radius: 10px;
  background: #fffefa;

  @media (max-width: 700px) {
    padding: 22px 18px;
  }
`;

export const PromptLabel = styled.span`
  color: #898f81;
  font: 10px var(--mono);
  letter-spacing: 1px;
  text-transform: uppercase;
`;

export const Prompt = styled.h2`
  margin: 8px 0 28px;
  font-size: 19px;
  font-weight: 500;
  color: #3e433b;
`;

export const Sentence = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding: 22px 0;
  border-top: 1px solid #e9e8e0;
  border-bottom: 1px solid #e9e8e0;
  font-family: var(--serif);
  font-size: 24px;
  line-height: 1.4;
`;

export const Slot = styled.button<{ $filled?: boolean; $final?: boolean }>`
  min-width: 120px;
  min-height: 44px;
  padding: 4px 14px;
  border: 1px ${({ $filled }) => ($filled ? 'solid' : 'dashed')} ${({ $filled, $final }) => ($final ? '#9fb39a' : $filled ? '#c9d1c3' : '#cfd2c5')};
  border-radius: 8px;
  background: ${({ $filled, $final }) => ($final ? '#eef3ea' : $filled ? '#f6f6ef' : 'transparent')};
  color: #252923;
  font-family: var(--serif);
  font-size: 22px;
  cursor: ${({ $filled, $final }) => ($filled && !$final ? 'pointer' : 'default')};

  small {
    color: #a0a398;
    font: 9px var(--mono);
    letter-spacing: 0.8px;
    text-transform: uppercase;
  }

  &:hover:not(:disabled) {
    border-color: #a8654e;
  }

  ${focusRing}
`;

export const Bank = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  min-height: 46px;
  margin-top: 22px;
`;

export const Tile = styled.button`
  min-height: 44px;
  padding: 8px 16px;
  border: 1px solid #e0dfd6;
  border-radius: 8px;
  background: #f9f8f3;
  color: #252923;
  font-family: var(--serif);
  font-size: 19px;
  cursor: pointer;
  transition: transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    border-color: #c9d1c3;
    box-shadow: 0 6px 16px #33351b0a;
  }

  &:disabled {
    color: #a0a398;
    cursor: not-allowed;
  }

  ${focusRing}
`;

type FeedbackTone = 'correct' | 'hint' | 'revealed';
const feedbackTones: Record<FeedbackTone, { border: string; background: string; accent: string }> = {
  correct: { border: '#c9d6c3', background: '#eef3ea', accent: '#536b50' },
  hint: { border: '#ead3c8', background: '#f8eee8', accent: '#a8654e' },
  revealed: { border: '#e2e1d8', background: '#f4f4ed', accent: '#3e433b' }
};

export const Feedback = styled.p<{ $tone: FeedbackTone }>`
  margin: 22px 0 0;
  padding: 14px 16px;
  border: 1px solid ${({ $tone }: { $tone: FeedbackTone }) => feedbackTones[$tone].border};
  border-radius: 8px;
  background: ${({ $tone }: { $tone: FeedbackTone }) => feedbackTones[$tone].background};
  color: #3e433b;
  font-size: 14px;
  line-height: 1.6;

  strong {
    color: ${({ $tone }: { $tone: FeedbackTone }) => feedbackTones[$tone].accent};
    font-weight: 600;
  }

  span {
    display: block;
    margin-top: 6px;
    color: #6f746a;
  }
`;

export const Review = styled.ul`
  margin: 32px 0 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid #e9e8e0;

  li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 13px 0;
    border-bottom: 1px solid #e9e8e0;
    font-family: var(--serif);
    font-size: 17px;
  }
`;

type OutcomeTone = 'first' | 'second' | 'missed';
const outcomeTones: Record<OutcomeTone, { color: string; background: string }> = {
  first: { color: '#536b50', background: '#eef3ea' },
  second: { color: '#8a6a2e', background: '#f7f0dc' },
  missed: { color: '#a8654e', background: '#f8eee8' }
};

export const OutcomeTag = styled.span<{ $outcome: OutcomeTone }>`
  flex-shrink: 0;
  padding: 4px 9px;
  border-radius: 20px;
  background: ${({ $outcome }: { $outcome: OutcomeTone }) => outcomeTones[$outcome].background};
  color: ${({ $outcome }: { $outcome: OutcomeTone }) => outcomeTones[$outcome].color};
  font: 9px var(--mono);
  letter-spacing: 0.8px;
  text-transform: uppercase;
`;
