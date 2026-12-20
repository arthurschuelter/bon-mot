import styled from 'styled-components';

export const GamesSection = styled.section`
  padding: 20px 0 28px;

  @media (max-width: 700px) {
    padding-top: 24px;
  }
`;

export const SectionHeading = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;

  h2 {
    margin: 12px 0 0;
    font-size: 27px;
    font-weight: 500;
    letter-spacing: -.8px;
  }

  h2 em {
    font-family: var(--serif);
    font-weight: 500;
    color: #a5684e;
  }

  @media (max-width: 700px) {
    h2 {
      font-size: 23px;
    }
  }
`;

export const FilterRow = styled.div`
  display: flex;
  gap: 8px;
  margin: 22px 0 17px;

  @media (max-width: 700px) {
    overflow: auto;
    padding-bottom: 4px;
  }
`;

export const FilterChip = styled.button<{ $selected: boolean }>`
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

export const ChipCount = styled.span`
  color: #d9e0d4;
  font: 9px var(--mono);
`;

export const GamesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 13px;

  @media (max-width: 1050px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;
