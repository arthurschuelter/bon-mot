import { useI18n } from '../i18n';
import * as S from './LanguageSwitcher.styles';

export default function LanguageSwitcher() {
  const { locale, setLocale, copy, languages } = useI18n();

  return (
    <S.Switcher role="group" aria-label={copy.language.label}>
      {languages.map(({ code, label, shortLabel }) => (
        <S.Option
          key={code}
          type="button"
          $selected={locale === code}
          aria-pressed={locale === code}
          aria-label={label}
          title={label}
          onClick={() => setLocale(code)}
        >
          {shortLabel}
        </S.Option>
      ))}
    </S.Switcher>
  );
}
