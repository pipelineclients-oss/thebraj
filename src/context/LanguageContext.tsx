import React, { createContext, useContext, useState, useEffect } from 'react';
import hiTranslations from '../locales/hi.json';
import enTranslations from '../locales/en.json';

export type Language = 'hi' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (path: string, fallback?: string) => string;
  isHindi: boolean;
  formatNumber: (n: number | string) => string;
  formatPrice: (amount: number) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const HINDI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

function toHindiDigits(numStr: string): string {
  return numStr.replace(/[0-9]/g, (d) => HINDI_DIGITS[parseInt(d, 10)]);
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    // 1. Check URL path
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      if (path.startsWith('/en')) return 'en';
      if (path.startsWith('/hi')) return 'hi';

      // 2. Check saved preference
      try {
        const saved = localStorage.getItem('thebraj_lang') || localStorage.getItem('divya_lang');
        if (saved === 'en' || saved === 'hi') return saved;
      } catch {
        // ignore
      }
    }
    // Default is Hindi as required
    return 'hi';
  });

  // Keep html lang and document title aligned
  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === 'hi'
        ? 'द ब्रज (The Braj) | पावन दर्शन, पूजन व तीर्थ सुविधा'
        : 'The Braj | Sacred Darshan, Seva & Pilgrimage Facilitation';
    try {
      localStorage.setItem('thebraj_lang', language);
      document.cookie = `thebraj_lang=${language}; path=/; max-age=31536000`;
    } catch {
      // ignore
    }
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    // Update URL if pathname doesn't reflect
    if (typeof window !== 'undefined') {
      const currentPath = window.location.pathname;
      let newPath = currentPath;
      if (currentPath.startsWith('/en') || currentPath.startsWith('/hi')) {
        newPath = `/${lang}${currentPath.substring(3)}`;
      } else {
        newPath = `/${lang}${currentPath === '/' ? '' : currentPath}`;
      }
      if (newPath !== currentPath) {
        window.history.pushState({}, '', newPath);
      }
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'hi' ? 'en' : 'hi');
  };

  // Safe nested key lookup
  const t = (path: string, fallback?: string): string => {
    const dict = language === 'hi' ? hiTranslations : enTranslations;
    const parts = path.split('.');
    let current: any = dict;
    for (const part of parts) {
      if (current && typeof current === 'object' && part in current) {
        current = current[part];
      } else {
        return fallback || path;
      }
    }
    return typeof current === 'string' ? current : fallback || path;
  };

  const formatNumber = (val: number | string): string => {
    const s = String(val);
    return language === 'hi' ? toHindiDigits(s) : s;
  };

  const formatPrice = (amount: number): string => {
    const formatted = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);

    if (language === 'hi') {
      return toHindiDigits(formatted);
    }
    return formatted;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
        isHindi: language === 'hi',
        formatNumber,
        formatPrice
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
