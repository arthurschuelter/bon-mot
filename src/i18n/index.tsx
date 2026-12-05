import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { en } from './en';
import { fr } from './fr';
import { pt } from './pt-br';
import { locales } from './types';
import type { LanguageMeta, Locale, Messages } from './types';

export type { LanguageMeta, Locale, Messages } from './types';
export { locales } from './types';

const storageKey = 'bon-mot.locale';

interface LocaleEntry {
  meta: LanguageMeta;
  messages: Messages;
}

// Single registry for interface languages. To add one: extend `locales` in
// types.ts, create its Messages dictionary, and add it here.
const registry: Record<Locale, LocaleEntry> = {
  en: { meta: { code: 'en', label: 'English', shortLabel: 'EN' }, messages: en },
  pt: { meta: { code: 'pt', label: 'Português', shortLabel: 'PT' }, messages: pt },
  fr: { meta: { code: 'fr', label: 'Français', shortLabel: 'FR' }, messages: fr }
};

export const languages: LanguageMeta[] = locales.map(code => registry[code].meta);

export const messages = locales.reduce((all, code) => {
  all[code] = registry[code].messages;
  return all;
}, {} as Record<Locale, Messages>);

interface I18nValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  copy: Messages;
  languages: LanguageMeta[];
}

function isLocale(value: string | null): value is Locale {
  return value !== null && (locales as readonly string[]).includes(value);
}

function readStoredLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  try {
    const stored = window.localStorage.getItem(storageKey);
    return isLocale(stored) ? stored : 'en';
  } catch {
    return 'en';
  }
}

// English is the safe default so components can still be rendered on their own
// (for example in tests). The app root always mounts I18nProvider.
const defaultValue: I18nValue = {
  locale: 'en',
  setLocale: () => undefined,
  copy: en,
  languages
};

const I18nContext = createContext<I18nValue>(defaultValue);

interface I18nProviderProps {
  children: ReactNode;
  initialLocale?: Locale;
}

export function I18nProvider({ children, initialLocale }: I18nProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(() => initialLocale ?? readStoredLocale());

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = messages[locale].meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', messages[locale].meta.description);
    try {
      window.localStorage.setItem(storageKey, locale);
    } catch {
      // Storage can be unavailable in private or embedded contexts; the
      // current session still switches language normally.
    }
  }, [locale]);

  const value = useMemo<I18nValue>(
    () => ({ locale, setLocale, copy: messages[locale], languages }),
    [locale, setLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
