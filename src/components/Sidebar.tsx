import Icon from './Icon';

function Sidebar() {
  return (
    <aside className="sidebar">
      <a className="brand" href="/" aria-label="Bon Mot home"><span className="brand-mark">b.</span><span>bon mot<span className="brand-dot">.</span></span></a>
      <div className="sidebar-label">YOUR SPACE</div>
      <nav className="side-nav" aria-label="Main navigation">
        <a className="nav-item active" href="/"><Icon name="grid" size={18} /> <span>Practice room</span><span className="nav-indicator" /></a>
        <a className="nav-item" href="#library"><Icon name="book" size={18} /> <span>Grammar library</span></a>
      </nav>
      <div className="sidebar-bottom">
        <div className="streak-card"><div className="streak-icon">✳</div><div><strong>Petit à petit</strong><span>A little every day.</span></div></div>
        <div className="profile"><div className="avatar">A</div><div className="profile-info"><strong>Bonjour!</strong><span>Your learning space</span></div><span className="profile-more">···</span></div>
      </div>
    </aside>
  );
}

export default Sidebar;
