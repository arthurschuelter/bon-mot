import styled, { css } from 'styled-components';

export const Switcher = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border: 1px solid #e3e2d9;
  border-radius: 999px;
  background: #f4f3ec;

  @media (max-width: 700px) {
    padding: 1px;
  }
`;

export const Option = styled.button<{ $selected: boolean }>`
  min-width: 25px;
  height: 22px;
  padding: 0 6px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: #8a8f84;
  font: 9px var(--mono);
  letter-spacing: .4px;
  cursor: pointer;
  transition: background .15s ease, color .15s ease;

  &:hover {
    color: #536b50;
  }

  &:focus-visible {
    outline: 2px solid #536b50;
    outline-offset: 1px;
  }

  ${({ $selected }) => $selected && css`
    background: #fffefa;
    color: #536b50;
    box-shadow: 0 1px 2px #33351b14;
  `}

  @media (max-width: 700px) {
    min-width: 23px;
    height: 20px;
    padding: 0 5px;
    font-size: 8px;
  }
`;
