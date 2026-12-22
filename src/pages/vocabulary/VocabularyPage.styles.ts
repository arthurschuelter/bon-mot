import styled from 'styled-components';

export const VocabularyIntro = styled.section`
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

export const VocabularyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 13px;
  margin-top: 18px;

  @media (max-width: 1050px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

export const VocabularyCard = styled.a`
  display: flex;
  flex-direction: column;
  min-height: 190px;
  padding: 18px 18px 15px;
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

export const Title = styled.h3`
  margin: 16px 0 7px;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -.3px;
`;

export const Summary = styled.p`
  margin: 0;
  color: #858a80;
  font-size: 12px;
  line-height: 1.65;
`;

export const CardBottom = styled.span`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding-top: 15px;
  border-top: 1px solid #f0efe9;
`;

export const Explore = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #4f674d;
  font-size: 10px;
  font-weight: 600;
`;

export const EmptyPanel = styled.div`
  margin-top: 24px;
  padding: clamp(40px, 8vw, 72px) 28px;
  text-align: center;
  border: 1px dashed #d8dbce;
  border-radius: 12px;
  background: #f4f4ed;

  > span {
    font-size: 24px;
    color: #af7959;
  }

  h2 {
    margin: 12px 0 8px;
    font: 500 24px var(--serif);
  }

  p {
    max-width: 440px;
    margin: 0 auto;
    color: #92968d;
    font-size: 13px;
    line-height: 1.7;
  }
`;

export const BackLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 22px;
  color: #4f674d;
  font-size: 10px;
  font-weight: 600;
`;
