import type { GameIcon, GameTone } from '../data/games';
import { useI18n } from '../i18n';
import Icon from './Icon';
import * as S from './CatalogCard.styles';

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
    <S.Card href={href} aria-label={copy.common.openCard(title, Boolean(isNew))}>
      <S.CardTopline>
        <S.GameIcon $tone={tone}><Icon name={icon} size={22} /></S.GameIcon>
        {isNew && <S.NewBadge>{copy.common.newBadge}</S.NewBadge>}
      </S.CardTopline>
      <S.GameCopy>
        {category && <S.GameCategory>{category}</S.GameCategory>}
        <S.GameTitle>{title}</S.GameTitle>
        <S.GameDescription>{description}</S.GameDescription>
      </S.GameCopy>
      <S.CardBottom>
        <S.GameLevel>{detail}</S.GameLevel>
        <S.CardArrow><Icon name="arrow" size={18} /></S.CardArrow>
      </S.CardBottom>
    </S.Card>
  );
}
