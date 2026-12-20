import styled from 'styled-components';

export const WelcomeSection = styled.section`
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  align-items: end;
  min-height: 240px;
  border-bottom: 1px solid var(--line);

  @media (max-width: 1050px) {
    min-height: 240px;
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    min-height: 0;
    padding: 32px 0 16px;
  }
`;

export const WelcomeText = styled.div`
  padding: 20px 0 12px;

  h1 {
    margin: 21px 0 15px;
    font-size: clamp(39px, 4.1vw, 56px);
    line-height: 1.05;
    letter-spacing: -2.7px;
    font-weight: 500;

    &:last-child {
      margin-bottom: 0;
    }

    em {
      font-family: var(--serif);
      font-weight: 500;
      color: #60765a;
    }
  }

  p {
    max-width: 380px;
    margin: 0;
    color: #878b82;
    font-size: 13px;
    line-height: 1.8;
  }

  @media (max-width: 700px) {
    padding: 0;

    h1 {
      font-size: 47px;
    }
  }
`;

export const TextLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin-top: 23px;
  color: #4f674d;
  font-size: 11px;
  font-weight: 600;
`;

export const HeroArt = styled.div`
  height: 240px;
  position: relative;
  overflow: hidden;
  display: grid;
  place-items: center;
  transform: scale(.82);

  @media (max-width: 1050px) {
    transform: scale(.8);
  }

  @media (max-width: 700px) {
    height: 220px;
    transform: none;
  }
`;

export const ArtSun = styled.div`
  position: absolute;
  width: 196px;
  height: 196px;
  border-radius: 50%;
  background: #efeee3;
  right: 21%;
  top: 12%;

  @media (max-width: 700px) {
    right: 26%;
    width: 155px;
    height: 155px;
  }
`;

export const ArtOrbit = styled.div`
  position: absolute;
  width: 245px;
  height: 245px;
  border: 1px solid #e0e1d3;
  border-radius: 50%;
  right: 16%;
  top: 3%;

  @media (max-width: 700px) {
    right: 20%;
    width: 200px;
    height: 200px;
  }
`;

export const OrbitTwo = styled(ArtOrbit)`
  width: 295px;
  height: 295px;
  right: 11%;
  top: -6%;
  border-style: dashed;
  opacity: .6;

  @media (max-width: 700px) {
    right: 14%;
    width: 250px;
    height: 250px;
  }
`;

export const ArtPaper = styled.div`
  position: absolute;
  width: 150px;
  height: 188px;
  border-radius: 5px;
  box-shadow: 0 13px 32px #42493217;
`;

export const PaperBack = styled(ArtPaper)`
  background: #d8ddd0;
  transform: rotate(9deg) translate(14px, 2px);
`;

export const PaperFront = styled(ArtPaper)`
  background: #fffdf8;
  padding: 25px 17px;
  transform: rotate(-5deg);
  border: 1px solid #efeee8;
`;

export const PaperLine = styled.div`
  height: 3px;
  width: 100%;
  background: #e8e9e1;
  border-radius: 2px;
  margin-top: 12px;
`;

export const PaperLineShort = styled(PaperLine)`
  width: 45%;
  margin-top: 10px;
  background: #d3dccb;
`;

export const PaperLineMid = styled(PaperLine)`
  width: 72%;
`;

export const PaperWord = styled.div`
  margin-top: 19px;
  color: #536b50;
  font: italic 21px var(--serif);
`;

export const PaperStamp = styled.div`
  position: absolute;
  right: 15px;
  bottom: 15px;
  width: 27px;
  height: 27px;
  border: 1px solid #e2c5b3;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: #ad765e;
  font: 9px var(--mono);
  transform: rotate(12deg);
`;

export const ArtSpark = styled.span`
  position: absolute;
  color: #b68460;
`;

export const SparkA = styled(ArtSpark)`
  font-size: 22px;
  right: 24%;
  top: 27%;
`;

export const SparkB = styled(ArtSpark)`
  font-size: 18px;
  left: 25%;
  bottom: 23%;
  color: #74856b;
`;

export const ArtCaption = styled.span`
  position: absolute;
  right: 8%;
  bottom: 27px;
  color: #9b9e91;
  font: italic 12px var(--serif);
  transform: rotate(-5deg);

  @media (max-width: 700px) {
    right: 6%;
    bottom: 16px;
  }
`;

export const PageFooter = styled.footer`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 0 26px;
  border-top: 1px solid var(--line);
  color: #a3a69c;
  font-size: 10px;

  em {
    font-family: var(--serif);
    color: #74826b;
  }

  > span:last-child {
    display: flex;
    align-items: center;
    gap: 6px;
    color: #9ca294;
  }

  @media (max-width: 700px) {
    gap: 15px;
    align-items: flex-start;

    > span:last-child {
      text-align: right;
    }
  }
`;
