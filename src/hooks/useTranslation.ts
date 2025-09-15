import { useMemo } from 'react';
import useAppStore from '../store/appStore';
import { t } from '../localization';

const useTranslation = () => {
  const language = useAppStore((state) => state.language);
  
  const translate = useMemo(() => {
    return (key: string) => t(key, language);
  }, [language]);
  
  return { t: translate, language };
};

export default useTranslation;