import { useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import Icon from './Icon';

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
    <aside className={`sidebar${collapsed ? ' is-collapsed' : ''}`}>
      <div className="sidebar-head">
        <a className="brand" href="/" aria-label={copy.sidebar.homeLabel} title={collapsed ? copy.sidebar.homeLabel : undefined}>
          <span className="brand-mark">b.</span>
          <span className="brand-word">bon mot<span className="brand-dot">.</span></span>
        </a>
        <button
          type="button"
          className="sidebar-toggle"
          onClick={() => setCollapsed(value => !value)}
          aria-expanded={!collapsed}
          aria-controls="sidebar-navigation"
          aria-label={toggleLabel}
          title={toggleLabel}
        >
          <Icon name={collapsed ? 'expand' : 'collapse'} size={17} />
        </button>
      </div>
      <div className="sidebar-label">{copy.sidebar.sectionLabel}</div>
      <nav className="side-nav" id="sidebar-navigation" aria-label={copy.sidebar.mainNavigation}>
        <a className="nav-item active" href="/" aria-label={copy.sidebar.practiceRoom} title={navTitle(copy.sidebar.practiceRoom)}>
          <Icon name="grid" size={18} /> <span className="nav-text">{copy.sidebar.practiceRoom}</span><span className="nav-indicator" />
        </a>
        <a className="nav-item" href="#library" aria-label={copy.sidebar.grammarLibrary} title={navTitle(copy.sidebar.grammarLibrary)}>
          <Icon name="book" size={18} /> <span className="nav-text">{copy.sidebar.grammarLibrary}</span>
        </a>
      </nav>
      <div className="sidebar-bottom">
        <div className="streak-card" title={collapsed ? `${copy.sidebar.streakTitle} · ${copy.sidebar.streakText}` : undefined}>
          <div className="streak-icon">✳</div>
          <div className="streak-text"><strong>{copy.sidebar.streakTitle}</strong><span>{copy.sidebar.streakText}</span></div>
        </div>
        <div className="profile" title={collapsed ? `${copy.sidebar.greeting} · ${copy.sidebar.learningSpace}` : undefined}>
          <div className="avatar">A</div>
          <div className="profile-info"><strong>{copy.sidebar.greeting}</strong><span>{copy.sidebar.learningSpace}</span></div>
          <span className="profile-more">···</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
