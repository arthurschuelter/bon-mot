import type { GameIcon, GameTone } from '../data/games';
import { useI18n } from '../i18n';
import Icon from './Icon';

interface CatalogCardProps {
  href: string;
  title: string;
  description: string;
  icon: GameIcon;
  tone: GameTone;
  detail: string;
  category?: string;
  isNew?: boolean;
}

export default function CatalogCard({ href, title, description, icon, tone, detail, category, isNew }: CatalogCardProps) {
  const { copy } = useI18n();

  return (
    <a className={`game-card ${tone}`} href={href} aria-label={copy.common.openCard(title, Boolean(isNew))}>
      <div className="card-topline">
        <span className="game-icon"><Icon name={icon} size={22} /></span>
        {isNew && <span className="new-badge">{copy.common.newBadge}</span>}
      </div>
      <div className="game-copy">
        {category && <span className="game-category">{category}</span>}
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="card-bottom">
        <span className="game-level">{detail}</span>
        <span className="card-arrow"><Icon name="arrow" size={18} /></span>
      </div>
    </a>
  );
}
