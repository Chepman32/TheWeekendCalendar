import React from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useAppStore from '../store/appStore';
import { useThemeContext } from '../components/ThemeContext';
import useTranslation from '../hooks/useTranslation';

const SettingsScreen = () => {
  const { colors } = useThemeContext();
  const { t } = useTranslation();

  // Safely get translations with fallbacks
  const getText = (key: string, fallback: string = key) => {
    try {
      return t ? t(key) : fallback;
    } catch (error) {
      console.warn('Translation error for key:', key, error);
      return fallback;
    }
  };

  const {
    theme,
    language,
    notificationsEnabled,
    hapticsEnabled,
    setTheme,
    setLanguage,
    setNotificationsEnabled,
    setHapticsEnabled,
  } = useAppStore();

  const themes = [
    { id: 'light' as const, name: 'Light' },
    { id: 'dark' as const, name: 'Dark' },
    { id: 'solar' as const, name: 'Solar' },
    { id: 'mono' as const, name: 'Mono' },
  ];

  const languages = [
    { code: 'en' as const, name: 'English' },
    { code: 'ru' as const, name: 'Русский' },
    { code: 'sp' as const, name: 'Español' },
    { code: 'de' as const, name: 'Deutsch' },
    { code: 'fr' as const, name: 'Français' },
    { code: 'por' as const, name: 'Português' },
    { code: 'jp' as const, name: '日本語' },
    { code: 'ch' as const, name: '中文' },
    { code: 'ko' as const, name: '한국어' },
    { code: 'ua' as const, name: 'Українська' },
  ];

  const toggleDarkMode = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  };

  const toggleNotifications = () => {
    setNotificationsEnabled(!notificationsEnabled);
  };

  const toggleHaptics = () => {
    setHapticsEnabled(!hapticsEnabled);
  };

  const showThemePicker = () => {
    const themeOptions = themes.map(t => t.name);
    const currentIndex = themes.findIndex(t => t.id === theme);

    Alert.alert(
      'Select Theme',
      '',
      themeOptions.map((option, index) => ({
        text: option,
        onPress: () => setTheme(themes[index].id),
        style: index === currentIndex ? 'destructive' : 'default',
      })),
      { cancelable: true }
    );
  };

  const showLanguagePicker = () => {
    const languageOptions = languages.map(l => l.name);
    const currentIndex = languages.findIndex(l => l.code === language);

    Alert.alert(
      'Select Language',
      '',
      languageOptions.map((option, index) => ({
        text: option,
        onPress: () => setLanguage(languages[index].code),
        style: index === currentIndex ? 'destructive' : 'default',
      })),
      { cancelable: true }
    );
  };

  const currentThemeName = themes.find(t => t.id === theme)?.name || 'Light';
  const currentLanguageName = languages.find(l => l.code === language)?.name || 'English';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>{getText('settings', 'Settings')}</Text>

      <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>{getText('theme', 'Theme')}</Text>

        <View style={styles.settingRow}>
          <Text style={[styles.settingLabel, { color: colors.textSecondary }]}>{getText('darkMode', 'Dark Mode')}</Text>
          <Switch
            value={theme === 'dark'}
            onValueChange={toggleDarkMode}
            trackColor={{ false: '#767577', true: colors.primary }}
            thumbColor={theme === 'dark' ? colors.card : colors.card}
          />
        </View>

        <View style={styles.settingRow}>
          <Text style={[styles.settingLabel, { color: colors.textSecondary }]}>{getText('theme', 'Theme')}</Text>
          <TouchableOpacity
            style={[styles.selector, { backgroundColor: colors.background, borderColor: colors.border }]}
            onPress={showThemePicker}
          >
            <Text style={[styles.selectorText, { color: colors.text }]}>
              {currentThemeName}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>{getText('language', 'Language')}</Text>

        <View style={styles.settingRow}>
          <Text style={[styles.settingLabel, { color: colors.textSecondary }]}>{getText('language', 'Language')}</Text>
          <TouchableOpacity
            style={[styles.selector, { backgroundColor: colors.background, borderColor: colors.border }]}
            onPress={showLanguagePicker}
          >
            <Text style={[styles.selectorText, { color: colors.text }]}>
              {currentLanguageName}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>{getText('notifications', 'Notifications')}</Text>

        <View style={styles.settingRow}>
          <Text style={[styles.settingLabel, { color: colors.textSecondary }]}>{getText('notifications', 'Notifications')}</Text>
          <Switch
            value={notificationsEnabled}
            onValueChange={toggleNotifications}
            trackColor={{ false: '#767577', true: colors.primary }}
            thumbColor={notificationsEnabled ? colors.card : colors.card}
          />
        </View>
      </View>

      <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>{getText('haptics', 'Haptics')}</Text>

        <View style={styles.settingRow}>
          <Text style={[styles.settingLabel, { color: colors.textSecondary }]}>{getText('haptics', 'Haptics')}</Text>
          <Switch
            value={hapticsEnabled}
            onValueChange={toggleHaptics}
            trackColor={{ false: '#767577', true: colors.primary }}
            thumbColor={hapticsEnabled ? colors.card : colors.card}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    marginBottom: 20,
    padding: 20,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    borderWidth: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  settingLabel: {
    fontSize: 16,
  },
  selector: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  selectorText: {
    fontSize: 16,
  },
});

export default SettingsScreen;