// Language mapping utilities for Calendarific API
// Maps app language codes to ISO 639-1 format used by Calendarific API

export type AppLanguageCode = 'en' | 'ru' | 'sp' | 'de' | 'fr' | 'por' | 'jp' | 'ch' | 'ko' | 'ua';

/**
 * Maps app language codes to ISO 639-1 format for Calendarific API
 */
export const mapAppLanguageToISO639 = (appLanguage: AppLanguageCode): string => {
  const languageMap: Record<AppLanguageCode, string> = {
    'en': 'en',   // English
    'ru': 'ru',   // Russian
    'sp': 'es',   // Spanish
    'de': 'de',   // German
    'fr': 'fr',   // French
    'por': 'pt',  // Portuguese
    'jp': 'ja',   // Japanese
    'ch': 'zh',   // Chinese
    'ko': 'ko',   // Korean
    'ua': 'uk',   // Ukrainian
  };

  return languageMap[appLanguage] || 'en'; // Default to English if unknown
};

/**
 * Validates if a language code is supported by Calendarific API
 */
export const validateLanguageCode = async (languageCode: string): Promise<boolean> => {
  try {
    const { getSupportedLanguages } = await import('../services/holidayService');
    const supportedLanguages = await getSupportedLanguages();
    return supportedLanguages.some(lang => lang['iso-639'] === languageCode);
  } catch (error) {
    console.warn('Could not validate language code, assuming valid:', error);
    return true; // Assume valid if we can't check
  }
};

/**
 * Gets the current language from the app store and maps it to ISO 639-1
 * Validates against supported languages and falls back to English if not supported
 */
export const getCurrentAPILanguage = async (): Promise<string> => {
  try {
    const useAppStore = require('../store/appStore').default;
    const { language } = useAppStore.getState();
    const mappedLanguage = mapAppLanguageToISO639(language);
    
    // Validate against supported languages
    const isValid = await validateLanguageCode(mappedLanguage);
    return isValid ? mappedLanguage : 'en';
  } catch (error) {
    console.warn('Could not get language from store, defaulting to English:', error);
    return 'en';
  }
};

/**
 * Synchronous version for backward compatibility
 * Use getCurrentAPILanguage() for new code
 */
export const getCurrentAPILanguageSync = (): string => {
  try {
    const useAppStore = require('../store/appStore').default;
    const { language } = useAppStore.getState();
    return mapAppLanguageToISO639(language);
  } catch (error) {
    console.warn('Could not get language from store, defaulting to English:', error);
    return 'en';
  }
};
