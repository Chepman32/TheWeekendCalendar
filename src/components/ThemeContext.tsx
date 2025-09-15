import React, { createContext, useContext } from 'react';
import useTheme from '../hooks/useTheme';
import { themes, ThemeColors } from '../theme';

interface ThemeContextType {
  colors: ThemeColors;
  theme: keyof typeof themes;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useThemeContext = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeContext must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const { colors, theme } = useTheme();

  const value: ThemeContextType = {
    colors,
    theme,
    isDark: theme === 'dark',
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
