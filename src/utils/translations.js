import en from './locales/en';

export const translations = {
  EN: en,
};

export const getTranslation = (language, key) => {
  return translations[language]?.[key] || translations.EN[key] || key;
};