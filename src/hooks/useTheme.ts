import { useMemo } from 'react';
import useAppStore from '../store/appStore';
import themes from '../theme';

const useTheme = () => {
  const theme = useAppStore((state) => state.theme);
  
  const colors = useMemo(() => {
    return themes[theme];
  }, [theme]);
  
  return { colors, theme };
};

export default useTheme;