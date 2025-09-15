import { NativeModules, Platform } from 'react-native';

const getDeviceLanguage = (): string => {
  try {
    if (Platform.OS === 'ios') {
      // iOS specific language detection
      if (NativeModules?.SettingsManager?.settings) {
        return (
          NativeModules.SettingsManager.settings.AppleLocale ||
          NativeModules.SettingsManager.settings.AppleLanguages?.[0] ||
          'en'
        );
      }
    } else {
      // Android specific language detection
      if (NativeModules?.I18nManager?.localeIdentifier) {
        return NativeModules.I18nManager.localeIdentifier;
      }
    }
  } catch (error) {
    console.warn('Error detecting device language:', error);
  }

  // Fallback: return 'en' if native modules aren't available or fail
  return 'en';
};

const getLanguageCode = (deviceLang: string): string => {
  if (!deviceLang || deviceLang === 'en') return 'en';

  const lang = deviceLang.split('_')[0].split('-')[0];

  // Supported languages
  const supportedLanguages = ['en', 'ru', 'sp', 'de', 'fr', 'por', 'jp', 'ch', 'ko', 'ua'];

  // Return supported language or default to 'en'
  return supportedLanguages.includes(lang) ? lang : 'en';
};

const deviceLanguage = getDeviceLanguage();
export const currentLanguage = getLanguageCode(deviceLanguage);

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
    // Tab labels
    home: 'Home',
    countries: 'Countries',
    // Country names
    country_US: 'United States',
    country_GB: 'United Kingdom',
    country_DE: 'Germany',
    country_FR: 'France',
    country_JP: 'Japan',
    country_AU: 'Australia',
    country_CA: 'Canada',
    country_BR: 'Brazil',
    country_IN: 'India',
    country_CN: 'China',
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
    // Tab labels
    home: 'Главная',
    countries: 'Страны',
    // Country names
    country_US: 'Соединенные Штаты',
    country_GB: 'Великобритания',
    country_DE: 'Германия',
    country_FR: 'Франция',
    country_JP: 'Япония',
    country_AU: 'Австралия',
    country_CA: 'Канада',
    country_BR: 'Бразилия',
    country_IN: 'Индия',
    country_CN: 'Китай',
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
    // Tab labels
    home: 'Inicio',
    countries: 'Países',
    // Country names
    country_US: 'Estados Unidos',
    country_GB: 'Reino Unido',
    country_DE: 'Alemania',
    country_FR: 'Francia',
    country_JP: 'Japón',
    country_AU: 'Australia',
    country_CA: 'Canadá',
    country_BR: 'Brasil',
    country_IN: 'India',
    country_CN: 'China',
  },
  // Additional languages would be added here
};

export const t = (key: string, lang: string = currentLanguage): string => {
  try {
    // Ensure we have a valid language code
    const safeLang = lang || currentLanguage || 'en';

    // Check if translations exist for the requested language
    if (translations[safeLang] && translations[safeLang][key]) {
      return translations[safeLang][key];
    }

    // Fallback to English
    if (translations.en && translations.en[key]) {
      return translations.en[key];
    }

    // Final fallback: return the key itself
    return key;
  } catch (error) {
    console.warn('Error in translation function:', error);
    return key;
  }
};