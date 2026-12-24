import { createContext, useContext } from 'react';
import type { TranslationSchema } from './translations';
import type { Language, LocalizedText } from '../types';

export interface LanguageContextValue {
  lang: Language;
  dir: 'rtl' | 'ltr';
  isRtl: boolean;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: TranslationSchema;
  pick: (text: LocalizedText) => string;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
