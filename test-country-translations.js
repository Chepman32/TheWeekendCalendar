// Simple test for country translations
const countryTranslations = {
  US: {
    en: 'United States',
    ru: 'Соединённые Штаты',
    sp: 'Estados Unidos',
    de: 'Vereinigte Staaten',
    fr: 'États-Unis',
    por: 'Estados Unidos',
    jp: 'アメリカ合衆国',
    ch: '美国',
    ko: '미국',
    ua: 'Сполучені Штати',
  },
  DE: {
    en: 'Germany',
    ru: 'Германия',
    sp: 'Alemania',
    de: 'Deutschland',
    fr: 'Allemagne',
    por: 'Alemanha',
    jp: 'ドイツ',
    ch: '德国',
    ko: '독일',
    ua: 'Німеччина',
  },
  JP: {
    en: 'Japan',
    ru: 'Япония',
    sp: 'Japón',
    de: 'Japan',
    fr: 'Japon',
    por: 'Japão',
    jp: '日本',
    ch: '日本',
    ko: '일본',
    ua: 'Японія',
  },
};

function getLocalizedCountryName(countryCode, language) {
  const translations = countryTranslations[countryCode];
  if (translations && translations[language]) {
    return translations[language];
  }

  // Fallback to English if available, otherwise return the country code
  if (translations && translations.en) {
    return translations.en;
  }

  return countryCode;
}

console.log('Testing country translations:');
console.log('US in Russian:', getLocalizedCountryName('US', 'ru'));
console.log('DE in Spanish:', getLocalizedCountryName('DE', 'sp'));
console.log('JP in Japanese:', getLocalizedCountryName('JP', 'jp'));
console.log('Unknown country:', getLocalizedCountryName('XX', 'ru'));
