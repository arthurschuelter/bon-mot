import { useI18n } from '../i18n';
import Icon from './Icon';

function Sidebar() {
  const { copy } = useI18n();

  return (
    <aside className="sidebar">
      <a className="brand" href="/" aria-label={copy.sidebar.homeLabel}><span className="brand-mark">b.</span><span>bon mot<span className="brand-dot">.</span></span></a>
      <div className="sidebar-label">{copy.sidebar.sectionLabel}</div>
      <nav className="side-nav" aria-label={copy.sidebar.mainNavigation}>
        <a className="nav-item active" href="/"><Icon name="grid" size={18} /> <span>{copy.sidebar.practiceRoom}</span><span className="nav-indicator" /></a>
        <a className="nav-item" href="#library"><Icon name="book" size={18} /> <span>{copy.sidebar.grammarLibrary}</span></a>
      </nav>
      <div className="sidebar-bottom">
        <div className="streak-card"><div className="streak-icon">✳</div><div><strong>{copy.sidebar.streakTitle}</strong><span>{copy.sidebar.streakText}</span></div></div>
        <div className="profile"><div className="avatar">A</div><div className="profile-info"><strong>{copy.sidebar.greeting}</strong><span>{copy.sidebar.learningSpace}</span></div><span className="profile-more">···</span></div>
      </div>
    </aside>
  );
}

export default Sidebar;
