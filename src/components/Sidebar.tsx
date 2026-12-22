import { useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import Icon from './Icon';
import * as S from './Sidebar.styles';

const storageKey = 'bon-mot.sidebar-collapsed';

function readCollapsed(): boolean {
  try {
    return window.localStorage.getItem(storageKey) === 'true';
  } catch {
    return false;
  }
}

function Sidebar() {
  const { copy } = useI18n();
  const [collapsed, setCollapsed] = useState(readCollapsed);
  const pathname = window.location.pathname;
  const onLibrary = pathname === '/library' || pathname.startsWith('/library/');
  const onVocabulary = pathname === '/vocabulary' || pathname.startsWith('/vocabulary/');

  useEffect(() => {
    document.documentElement.classList.toggle('sidebar-collapsed', collapsed);
    try {
      window.localStorage.setItem(storageKey, String(collapsed));
    } catch {
      // Storage can be unavailable; the sidebar still collapses for this visit.
    }
    return () => {
      document.documentElement.classList.remove('sidebar-collapsed');
    };
  }, [collapsed]);

  const toggleLabel = collapsed ? copy.sidebar.expandLabel : copy.sidebar.collapseLabel;
  const navTitle = (label: string) => (collapsed ? label : undefined);

  return (
    <S.SidebarContainer $collapsed={collapsed}>
      <S.SidebarHead $collapsed={collapsed}>
        <S.Brand href="/" aria-label={copy.sidebar.homeLabel} title={collapsed ? copy.sidebar.homeLabel : undefined}>
          <S.BrandMark>b.</S.BrandMark>
          <S.BrandWord $collapsed={collapsed}>bon mot<S.BrandDot>.</S.BrandDot></S.BrandWord>
        </S.Brand>
        <S.SidebarToggle
          type="button"
          onClick={() => setCollapsed(value => !value)}
          aria-expanded={!collapsed}
          aria-controls="sidebar-navigation"
          aria-label={toggleLabel}
          title={toggleLabel}
        >
          <Icon name={collapsed ? 'expand' : 'collapse'} size={17} />
        </S.SidebarToggle>
      </S.SidebarHead>
      <S.SidebarLabel $collapsed={collapsed}>{copy.sidebar.sectionLabel}</S.SidebarLabel>
      <S.SideNav id="sidebar-navigation" aria-label={copy.sidebar.mainNavigation}>
        <S.NavItem $active={!onLibrary && !onVocabulary} $collapsed={collapsed} href="/" aria-current={!onLibrary && !onVocabulary ? 'page' : undefined} aria-label={copy.sidebar.practiceRoom} title={navTitle(copy.sidebar.practiceRoom)}>
          <Icon name="grid" size={18} /> <S.NavText $collapsed={collapsed}>{copy.sidebar.practiceRoom}</S.NavText>{!onLibrary && !onVocabulary && <S.NavIndicator $collapsed={collapsed} />}
        </S.NavItem>
        <S.NavItem $active={onLibrary} $collapsed={collapsed} href="/library" aria-current={onLibrary ? 'page' : undefined} aria-label={copy.sidebar.grammarLibrary} title={navTitle(copy.sidebar.grammarLibrary)}>
          <Icon name="book" size={18} /> <S.NavText $collapsed={collapsed}>{copy.sidebar.grammarLibrary}</S.NavText>{onLibrary && <S.NavIndicator $collapsed={collapsed} />}
        </S.NavItem>
        <S.NavItem $active={onVocabulary} $collapsed={collapsed} href="/vocabulary" aria-current={onVocabulary ? 'page' : undefined} aria-label={copy.sidebar.vocabulary} title={navTitle(copy.sidebar.vocabulary)}>
          <Icon name="spark" size={18} /> <S.NavText $collapsed={collapsed}>{copy.sidebar.vocabulary}</S.NavText>{onVocabulary && <S.NavIndicator $collapsed={collapsed} />}
        </S.NavItem>
      </S.SideNav>
      <S.SidebarBottom>
        <S.StreakCard $collapsed={collapsed} title={collapsed ? `${copy.sidebar.streakTitle} · ${copy.sidebar.streakText}` : undefined}>
          <S.StreakIcon>✳</S.StreakIcon>
          <S.StreakText $collapsed={collapsed}><strong>{copy.sidebar.streakTitle}</strong><span>{copy.sidebar.streakText}</span></S.StreakText>
        </S.StreakCard>
        <S.Profile $collapsed={collapsed} title={collapsed ? `${copy.sidebar.greeting} · ${copy.sidebar.learningSpace}` : undefined}>
          <S.Avatar>A</S.Avatar>
          <S.ProfileInfo $collapsed={collapsed}><strong>{copy.sidebar.greeting}</strong><span>{copy.sidebar.learningSpace}</span></S.ProfileInfo>
          <S.ProfileMore $collapsed={collapsed}>···</S.ProfileMore>
        </S.Profile>
      </S.SidebarBottom>
    </S.SidebarContainer>
  );
}

export default Sidebar;
