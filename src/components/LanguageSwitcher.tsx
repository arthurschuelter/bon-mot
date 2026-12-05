import { useI18n } from '../i18n';

export default function LanguageSwitcher() {
  const { locale, setLocale, copy, languages } = useI18n();

  return (
    <div className="language-switcher" role="group" aria-label={copy.language.label}>
      {languages.map(({ code, label, shortLabel }) => (
        <button
          key={code}
          type="button"
          className={`language-option${locale === code ? ' selected' : ''}`}
          aria-pressed={locale === code}
          aria-label={label}
          title={label}
          onClick={() => setLocale(code)}
        >
          {shortLabel}
        </button>
      ))}
    </div>
  );
}
