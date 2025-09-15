import { useMemo } from 'react';
import useAppStore from '../store/appStore';
import { t } from '../localization';

const useTranslation = () => {
  const language = useAppStore((state) => state.language) || 'en';

  const translate = useMemo(() => {
    return (key: string) => {
      try {
        return t(key, language);
      } catch (error) {
        console.warn('Error in translation hook:', error);
        return key; // Fallback to key if translation fails
      }
    };
  }, [language]);

  return { t: translate, language };
};

export default useTranslation;