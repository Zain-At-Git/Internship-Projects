import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { SupportedLanguage, TranslationKeys, LanguageOption } from '../types/translation';
import { getTranslation, languageOptions } from '../translations';

interface TranslationContextType {
  currentLanguage: SupportedLanguage;
  translations: TranslationKeys;
  changeLanguage: (language: SupportedLanguage) => void;
  availableLanguages: LanguageOption[];
  isRTL: boolean;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

interface TranslationProviderProps {
  children: ReactNode;
}

export const TranslationProvider: React.FC<TranslationProviderProps> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguage>(() => {
    // Get saved language from localStorage or default to English
    const savedLanguage = localStorage.getItem('selectedLanguage') as SupportedLanguage;
    return savedLanguage && ['en', 'ur', 'ar'].includes(savedLanguage) ? savedLanguage : 'en';
  });

  const [translations, setTranslations] = useState<TranslationKeys>(() => 
    getTranslation(currentLanguage)
  );

  const changeLanguage = (language: SupportedLanguage) => {
    setCurrentLanguage(language);
    setTranslations(getTranslation(language));
    localStorage.setItem('selectedLanguage', language);
    
    // Update document direction for RTL languages
    const selectedLanguage = languageOptions.find(lang => lang.code === language);
    if (selectedLanguage) {
      document.documentElement.dir = selectedLanguage.direction;
      document.documentElement.lang = language;
    }
  };

  useEffect(() => {
    // Set initial direction and language
    const selectedLanguage = languageOptions.find(lang => lang.code === currentLanguage);
    if (selectedLanguage) {
      document.documentElement.dir = selectedLanguage.direction;
      document.documentElement.lang = currentLanguage;
    }
  }, [currentLanguage]);

  const isRTL = languageOptions.find(lang => lang.code === currentLanguage)?.direction === 'rtl';

  const value: TranslationContextType = {
    currentLanguage,
    translations,
    changeLanguage,
    availableLanguages: languageOptions,
    isRTL,
  };

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = (): TranslationContextType => {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};