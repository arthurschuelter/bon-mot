import styled from 'styled-components';

interface FilterChipProps {
  $selected: boolean;
}

export const FilterChip = styled.button<FilterChipProps>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border: 1px solid ${({ $selected }) => ($selected ? '#536b50' : '#e6e5dc')};
  border-radius: 20px;
  background: ${({ $selected }) => ($selected ? '#536b50' : 'transparent')};
  color: ${({ $selected }) => ($selected ? '#fff' : '#888c83')};
  font: inherit;
  font-size: 10px;
  white-space: nowrap;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${({ $selected }) => ($selected ? '#fff' : '#536b50')};
    outline-offset: -4px;
  }
`;
