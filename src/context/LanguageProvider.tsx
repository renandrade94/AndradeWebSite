import React, { useState } from 'react';
import { LanguageContext, translations, type Language } from './LanguageContext';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const saved = localStorage.getItem('andrade_lang') as Language;
        if (saved && (saved === 'pt' || saved === 'en' || saved === 'es')) {
          return saved;
        }
      }
    } catch {
      // Ignore Safari private browsing storage restrictions
    }
    try {
      const navLang = typeof navigator !== 'undefined' && navigator.language ? navigator.language.toLowerCase() : 'pt';
      if (navLang.startsWith('en')) return 'en';
      if (navLang.startsWith('es')) return 'es';
    } catch {
      // Ignore
    }
    return 'pt';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('andrade_lang', lang);
      }
    } catch {
      // Ignore Safari private browsing storage restrictions
    }
  };

  const t = (key: string): string => {
    const langDict = translations[language] || translations.pt;
    return (langDict as Record<string, string>)[key] || (translations.pt as Record<string, string>)[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
