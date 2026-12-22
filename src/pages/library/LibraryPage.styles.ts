import styled from 'styled-components';

export const LibraryIntro = styled.section`
  padding: clamp(32px, 5vw, 54px) 0 32px;
  border-bottom: 1px solid var(--line);

  h1 {
    max-width: 760px;
    margin: 14px 0;
    font-size: clamp(36px, 5vw, 52px);
    font-weight: 500;
    letter-spacing: -.04em;
    line-height: 1.1;

    em {
      font-family: var(--serif);
      font-weight: 500;
      color: #60765a;
      letter-spacing: -.02em;
    }
  }

  p {
    max-width: 560px;
    margin: 0;
    color: #6f746a;
    font-size: 15px;
    line-height: 1.7;
  }
`;

export const LibraryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 18px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

export const LibraryCard = styled.a`
  display: flex;
  flex-direction: column;
  min-height: 238px;
  padding: 20px 21px 18px;
  border: 1px solid #e8e7df;
  border-radius: 12px;
  background: #fffefa;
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
    min-height: 0;
  }
`;

export const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

export const Level = styled.span`
  color: #a5a79f;
  font: 8px var(--mono);
  letter-spacing: .4px;
`;

export const Category = styled.span`
  margin-top: 18px;
  color: #9a9d93;
  font: 8px var(--mono);
  text-transform: uppercase;
  letter-spacing: .8px;
`;

export const Title = styled.h3`
  margin: 5px 0 7px;
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -.4px;
`;

export const Summary = styled.p`
  margin: 0;
  color: #858a80;
  font-size: 12px;
  line-height: 1.65;
`;

export const Example = styled.p`
  margin: 16px 0 0;
  padding: 11px 13px;
  border-left: 2px solid #d3dccb;
  border-radius: 0 8px 8px 0;
  background: #f7f6f0;
  color: #536b50;
  font: italic 15px var(--serif);
  line-height: 1.5;
`;

export const CardBottom = styled.span`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid #f0efe9;
`;

export const Practice = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #4f674d;
  font-size: 10px;
  font-weight: 600;
`;
