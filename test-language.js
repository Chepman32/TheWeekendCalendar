// Simple test for language mapping
const languageMap = {
  en: 'en', // English
  ru: 'ru', // Russian
  sp: 'es', // Spanish
  de: 'de', // German
  fr: 'fr', // French
  por: 'pt', // Portuguese
  jp: 'ja', // Japanese
  ch: 'zh', // Chinese
  ko: 'ko', // Korean
  ua: 'uk', // Ukrainian
};

function mapAppLanguageToISO639(appLanguage) {
  return languageMap[appLanguage] || 'en';
}

console.log('Testing language mapping:');
console.log('en ->', mapAppLanguageToISO639('en'));
console.log('ru ->', mapAppLanguageToISO639('ru'));
console.log('sp ->', mapAppLanguageToISO639('sp'));
console.log('jp ->', mapAppLanguageToISO639('jp'));
console.log('ch ->', mapAppLanguageToISO639('ch'));
console.log('unknown ->', mapAppLanguageToISO639('unknown'));
