// Test country translations
const countryTranslations = {
  BW: {
    en: 'Botswana',
    ru: 'Ботсвана',
    sp: 'Botsuana',
    de: 'Botswana',
    fr: 'Botswana',
    por: 'Botsuana',
    jp: 'ボツワナ',
    ch: '博茨瓦纳',
    ko: '보츠와나',
    ua: 'Ботсвана',
  },
  VG: {
    en: 'British Virgin Islands',
    ru: 'Британские Виргинские острова',
    sp: 'Islas Vírgenes Británicas',
    de: 'Britische Jungferninseln',
    fr: 'Îles Vierges britanniques',
    por: 'Ilhas Virgens Britânicas',
    jp: 'イギリス領ヴァージン諸島',
    ch: '英属维尔京群岛',
    ko: '영국령 버진아일랜드',
    ua: 'Британські Віргінські острови',
  },
  BN: {
    en: 'Brunei',
    ru: 'Бруней',
    sp: 'Brunéi',
    de: 'Brunei',
    fr: 'Brunei',
    por: 'Brunei',
    jp: 'ブルネイ',
    ch: '文莱',
    ko: '브루나이',
    ua: 'Бруней',
  },
  BG: {
    en: 'Bulgaria',
    ru: 'Болгария',
    sp: 'Bulgaria',
    de: 'Bulgarien',
    fr: 'Bulgarie',
    por: 'Bulgária',
    jp: 'ブルガリア',
    ch: '保加利亚',
    ko: '불가리아',
    ua: 'Болгарія',
  },
  BF: {
    en: 'Burkina Faso',
    ru: 'Буркина-Фасо',
    sp: 'Burkina Faso',
    de: 'Burkina Faso',
    fr: 'Burkina Faso',
    por: 'Burkina Faso',
    jp: 'ブルキナファソ',
    ch: '布基纳法索',
    ko: '부르키나파소',
    ua: 'Буркіна-Фасо',
  },
  BI: {
    en: 'Burundi',
    ru: 'Бурунди',
    sp: 'Burundi',
    de: 'Burundi',
    fr: 'Burundi',
    por: 'Burundi',
    jp: 'ブルンジ',
    ch: '布隆迪',
    ko: '부룬디',
    ua: 'Бурунді',
  },
  CV: {
    en: 'Cabo Verde',
    ru: 'Кабо-Верде',
    sp: 'Cabo Verde',
    de: 'Kap Verde',
    fr: 'Cap-Vert',
    por: 'Cabo Verde',
    jp: 'カーボベルデ',
    ch: '佛得角',
    ko: '카보베르데',
    ua: 'Кабо-Верде',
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

console.log('Testing expanded translations:');
console.log('BW (Botswana) in Russian:', getLocalizedCountryName('BW', 'ru'));
console.log(
  'VG (British Virgin Islands) in Russian:',
  getLocalizedCountryName('VG', 'ru'),
);
console.log('BN (Brunei) in Russian:', getLocalizedCountryName('BN', 'ru'));
console.log('BG (Bulgaria) in Russian:', getLocalizedCountryName('BG', 'ru'));
console.log(
  'BF (Burkina Faso) in Russian:',
  getLocalizedCountryName('BF', 'ru'),
);
console.log('BI (Burundi) in Russian:', getLocalizedCountryName('BI', 'ru'));
console.log('CV (Cabo Verde) in Russian:', getLocalizedCountryName('CV', 'ru'));
