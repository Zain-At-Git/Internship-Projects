import { en } from './en';
import { ur } from './ur';
import { SupportedLanguage, TranslationKeys, LanguageOption } from '../types/translation';

export const translations: Record<SupportedLanguage, TranslationKeys> = {
  en,
  ur,
  ar: en, // Fallback to English for Arabic until translations are added
};

export const languageOptions: LanguageOption[] = [
  {
    code: 'en',
    name: 'English',
    flag: '/unitedking.png',
    direction: 'ltr',
  },
  {
    code: 'ur',
    name: 'اردو',
    flag: '/pakistan-flag.png',
    direction: 'rtl',
  },
  {
    code: 'ar',
    name: 'العربية',
    flag: '/saudi-flag.png',
    direction: 'rtl',
  },
];

export const getTranslation = (language: SupportedLanguage): TranslationKeys => {
  return translations[language] || translations.en;
};