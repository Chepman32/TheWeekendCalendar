export const themes = {
  light: {
    background: '#f5f5f5',
    card: '#ffffff',
    text: '#333333',
    textSecondary: '#666666',
    primary: '#007AFF',
    secondary: '#34C759',
    accent: '#FF9500',
    border: '#ddd',
    shadow: '#000',
  },
  dark: {
    background: '#1c1c1e',
    card: '#2c2c2e',
    text: '#ffffff',
    textSecondary: '#bbbbbb',
    primary: '#0a84ff',
    secondary: '#30d158',
    accent: '#ff9f0a',
    border: '#444',
    shadow: '#000',
  },
  solar: {
    background: '#fdf6e3',
    card: '#eee8d5',
    text: '#657b83',
    textSecondary: '#93a1a1',
    primary: '#268bd2',
    secondary: '#859900',
    accent: '#cb4b16',
    border: '#ccc',
    shadow: '#586e75',
  },
  mono: {
    background: '#f0f0f0',
    card: '#ffffff',
    text: '#333333',
    textSecondary: '#666666',
    primary: '#666666',
    secondary: '#999999',
    accent: '#333333',
    border: '#cccccc',
    shadow: '#000000',
  },
};

export type Theme = keyof typeof themes;
export type ThemeColors = typeof themes.light;

export default themes;