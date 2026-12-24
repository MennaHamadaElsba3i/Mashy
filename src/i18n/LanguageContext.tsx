import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { translations } from './translations';
import { LanguageContext, type LanguageContextValue } from './useLanguage';
import type { Language, LocalizedText } from '../types';

const STORAGE_KEY = 'mashy-lang';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'ar';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // Ignore storage access issues
  }
  return 'ar';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.cookie = `mashy-lang=${next};path=/;max-age=31536000;SameSite=Lax`;
    } catch {
      // Ignore cookie/storage issues
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'ar' ? 'en' : 'ar');
  }, [lang, setLang]);

  const dir: 'rtl' | 'ltr' = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = translations[lang].meta.siteTitle;
  }, [lang, dir]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      dir,
      isRtl: lang === 'ar',
      setLang,
      toggleLang,
      t: translations[lang],
      pick: (text: LocalizedText) => text[lang],
    }),
    [lang, dir, setLang, toggleLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
