import styled from 'styled-components';

export const PlaceholderPage = styled.main`
  max-width: 760px;
  margin: 0 auto;
  padding: 12vh 24px;
  color: var(--ink);

  h1 {
    margin: 14px 0;
    font: 500 48px var(--serif);
  }

  > p {
    color: #858a80;
    line-height: 1.7;
  }

  @media (max-width: 700px) {
    h1 {
      font-size: 38px;
    }
  }
`;

export const PlaceholderTopbar = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 28px;
`;

export const PlaceholderBack = styled.a`
  color: #71836c;
  font-size: 13px;
`;

export const PlaceholderCategory = styled.span`
  display: block;
  margin-top: 54px;
  color: #898f81;
  font: 10px var(--mono);
  letter-spacing: 1px;
  text-transform: uppercase;
`;

export const PlaceholderPanel = styled.div`
  margin-top: 48px;
  padding: 50px 28px;
  text-align: center;
  border: 1px dashed #d8dbce;
  border-radius: 12px;
  background: #f4f4ed;

  > span {
    font-size: 24px;
    color: #af7959;
  }

  h2 {
    font: 500 23px var(--serif);
  }

  p {
    color: #92968d;
    font-size: 13px;
  }
`;
