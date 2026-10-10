import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
type Language = 'en' | 'ua';

interface LanguageContextType {
  currentLanguage: Language;
  changeLanguage: (lang: Language) => void;
  isLoading: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANGUAGE_STORAGE_KEY = 'preferred_language';

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');
  const [isLoading, setIsLoading] = useState(false);

  // Initialize language on mount
  useEffect(() => {
    const initializeLanguage = async () => {
      const pathSegments = location.pathname.split('/').filter(Boolean);
      const urlLang = pathSegments[0];

      // Explicit locale prefix in the URL wins.
      if (urlLang === 'en' || urlLang === 'ua') {
        setCurrentLanguage(urlLang);
        await i18n.changeLanguage(urlLang);
        localStorage.setItem(LANGUAGE_STORAGE_KEY, urlLang);
        setIsLoading(false);
        return;
      }

      // Apex `/` is the preferred English homepage — always render English here.
      // Do not geolocate-swap content or redirect away; users pick UA via the switcher (/ua/).
      setCurrentLanguage('en');
      await i18n.changeLanguage('en');
      if (!localStorage.getItem(LANGUAGE_STORAGE_KEY)) {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, 'en');
      }
      setIsLoading(false);
    };

    initializeLanguage();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run on mount

  const changeLanguage = async (lang: Language) => {
    setCurrentLanguage(lang);
    await i18n.changeLanguage(lang);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);

    // Preserve current page path when switching languages
    const currentPath = location.pathname;
    const pathSegments = currentPath.split('/').filter(Boolean);
    
    // Remove current language prefix if present
    if (pathSegments[0] === 'en' || pathSegments[0] === 'ua') {
      pathSegments.shift();
    }
    
    // Construct new path with new language. English home prefers apex `/`.
    // Marketing paths use trailing-slash form to match sitemap canonicals.
    const newPath =
      pathSegments.length > 0
        ? `/${lang}/${pathSegments.join('/')}/`
        : lang === 'en'
          ? '/'
          : `/${lang}/`;

    navigate(newPath);
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, changeLanguage, isLoading }}>
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

