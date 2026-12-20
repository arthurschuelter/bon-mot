import styled, { css } from 'styled-components';

export const SidebarContainer = styled.aside<{ $collapsed: boolean }>`
  position: fixed;
  inset: 0 auto 0 0;
  width: 244px;
  padding: 30px 19px 20px 26px;
  background: #f2f1e9;
  border-right: 1px solid #e9e8df;
  display: flex;
  flex-direction: column;
  z-index: 2;
  transition: width .2s ease, padding .2s ease;

  ${({ $collapsed }) => $collapsed && css`
    width: 76px;
    padding: 30px 12px 20px;
  `}

  @media (max-width: 1050px) {
    width: 205px;

    ${({ $collapsed }) => $collapsed && css`
      width: 76px;
    `}
  }

  @media (max-width: 700px) {
    position: static;
    width: auto;
    height: auto;
    padding: 14px 20px;
    border-right: 0;
    border-bottom: 1px solid #e9e8df;
    flex-direction: row;
    align-items: center;
  }
`;

export const SidebarHead = styled.div<{ $collapsed: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;

  ${({ $collapsed }) => $collapsed && css`
    flex-direction: column;
    gap: 16px;
  `}

  @media (max-width: 700px) {
    width: 100%;

    ${({ $collapsed }) => $collapsed && css`
      flex-direction: row;
      gap: 0;
    `}
  }
`;

export const Brand = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -.7px;
`;

export const BrandMark = styled.span`
  height: 30px;
  width: 30px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: #536b50;
  color: #fff;
  font: italic 21px var(--serif);
`;

export const BrandWord = styled.span<{ $collapsed: boolean }>`
  ${({ $collapsed }) => $collapsed && 'display: none;'}

  @media (max-width: 700px) {
    display: inline;
  }
`;

export const BrandDot = styled.span`
  color: #a8654e;
`;

export const SidebarToggle = styled.button`
  display: grid;
  place-items: center;
  flex: none;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #8a9082;
  cursor: pointer;
  transition: background .15s ease, color .15s ease;

  &:hover {
    background: #e6e7dc;
    color: #394b37;
  }

  &:focus-visible {
    outline: 2px solid var(--green);
    outline-offset: 1px;
  }

  @media (max-width: 700px) {
    display: none;
  }
`;

export const SidebarLabel = styled.div<{ $collapsed: boolean }>`
  margin: 62px 0 14px 11px;
  color: #a2a49a;
  font: 10px var(--mono);
  letter-spacing: 1px;

  ${({ $collapsed }) => $collapsed && 'display: none;'}

  @media (max-width: 700px) {
    display: none;
  }
`;

export const SideNav = styled.nav`
  display: grid;
  gap: 5px;

  @media (max-width: 700px) {
    display: none;
  }
`;

export const NavItem = styled.a<{ $active?: boolean; $collapsed: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  height: 44px;
  padding: 0 12px;
  border-radius: 8px;
  color: #777d73;
  font-size: 13px;

  ${({ $active }) => $active && css`
    background: #e6e7dc;
    color: #394b37;
    font-weight: 600;
  `}

  ${({ $collapsed }) => $collapsed && css`
    justify-content: center;
    padding: 0;
  `}
`;

export const NavText = styled.span<{ $collapsed: boolean }>`
  ${({ $collapsed }) => $collapsed && 'display: none;'}
`;

export const NavIndicator = styled.span<{ $collapsed: boolean }>`
  position: absolute;
  right: 12px;
  width: 6px;
  height: 6px;
  background: #6c815f;
  border-radius: 50%;

  ${({ $collapsed }) => $collapsed && 'display: none;'}
`;

export const SidebarBottom = styled.div`
  margin-top: auto;

  @media (max-width: 700px) {
    display: none;
  }
`;

export const StreakCard = styled.div<{ $collapsed: boolean }>`
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 13px 12px;
  border: 1px solid #e4e3d9;
  border-radius: 10px;
  background: #f7f6f0;

  ${({ $collapsed }) => $collapsed && css`
    justify-content: center;
    padding: 10px 0;
  `}
`;

export const StreakIcon = styled.div`
  display: grid;
  place-items: center;
  width: 31px;
  height: 31px;
  border-radius: 9px;
  background: #f0e4cd;
  color: #af754c;
  font-size: 20px;
`;

export const StreakText = styled.div<{ $collapsed: boolean }>`
  ${({ $collapsed }) => $collapsed && 'display: none;'}

  strong,
  span {
    display: block;
  }

  strong {
    font-size: 11px;
  }

  span {
    margin-top: 3px;
    color: #92968d;
    font-size: 10px;
  }
`;

export const Profile = styled.div<{ $collapsed: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 19px;
  padding: 15px 3px 0;
  border-top: 1px solid #e3e2d9;

  ${({ $collapsed }) => $collapsed && css`
    justify-content: center;
    padding: 15px 0 0;
  `}
`;

export const Avatar = styled.div`
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #d9d9c8;
  color: #536b50;
  font: italic 17px var(--serif);
`;

export const ProfileInfo = styled.div<{ $collapsed: boolean }>`
  flex: 1;

  ${({ $collapsed }) => $collapsed && 'display: none;'}

  strong,
  span {
    display: block;
  }

  strong {
    font-size: 11px;
  }

  span {
    margin-top: 3px;
    color: #92968d;
    font-size: 10px;
  }
`;

export const ProfileMore = styled.span<{ $collapsed: boolean }>`
  font-size: 19px;
  color: #969b91;

  ${({ $collapsed }) => $collapsed && 'display: none;'}
`;
