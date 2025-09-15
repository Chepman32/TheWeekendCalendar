import { NativeModules, Platform } from 'react-native';

const deviceLanguage =
  Platform.OS === 'ios'
    ? NativeModules.SettingsManager.settings.AppleLocale ||
      NativeModules.SettingsManager.settings.AppleLanguages[0] // iOS 13
    : NativeModules.I18nManager.localeIdentifier;

const getLanguageCode = () => {
  if (!deviceLanguage) return 'en';
  
  const lang = deviceLanguage.split('_')[0].split('-')[0];
  
  // Supported languages
  const supportedLanguages = ['en', 'ru', 'sp', 'de', 'fr', 'por', 'jp', 'ch', 'ko', 'ua'];
  
  // Return supported language or default to 'en'
  return supportedLanguages.includes(lang) ? lang : 'en';
};

export const currentLanguage = getLanguageCode();

export const translations: Record<string, Record<string, string>> = {
  en: {
    appName: 'The Weekend Calendar',
    tagline: 'Plan Your Long Weekends Like a Pro',
    welcome: 'Welcome',
    selectCountry: 'Select a Country',
    searchCountries: 'Search countries...',
    longWeekends: 'Long Weekends',
    holidayDetails: 'Holiday Details',
    settings: 'Settings',
    about: 'About',
    darkMode: 'Dark Mode',
    notifications: 'Notifications',
    haptics: 'Haptics',
    language: 'Language',
    theme: 'Theme',
    dataProvidedBy: 'Data provided by Nager.Date API',
  },
  ru: {
    appName: 'Календарь выходных',
    tagline: 'Планируйте свои длинные выходные как профессионал',
    welcome: 'Добро пожаловать',
    selectCountry: 'Выберите страну',
    searchCountries: 'Поиск стран...',
    longWeekends: 'Длинные выходные',
    holidayDetails: 'Детали праздника',
    settings: 'Настройки',
    about: 'О приложении',
    darkMode: 'Темный режим',
    notifications: 'Уведомления',
    haptics: 'Тактильные ощущения',
    language: 'Язык',
    theme: 'Тема',
    dataProvidedBy: 'Данные предоставлены Nager.Date API',
  },
  sp: {
    appName: 'Calendario de Fin de Semana',
    tagline: 'Planifica tus largos fines de semana como un profesional',
    welcome: 'Bienvenido',
    selectCountry: 'Selecciona un país',
    searchCountries: 'Buscar países...',
    longWeekends: 'Largos fines de semana',
    holidayDetails: 'Detalles del feriado',
    settings: 'Configuración',
    about: 'Acerca de',
    darkMode: 'Modo oscuro',
    notifications: 'Notificaciones',
    haptics: 'Hápticos',
    language: 'Idioma',
    theme: 'Tema',
    dataProvidedBy: 'Datos proporcionados por Nager.Date API',
  },
  // Additional languages would be added here
};

export const t = (key: string, lang: string = currentLanguage): string => {
  return translations[lang]?.[key] || translations.en[key] || key;
};