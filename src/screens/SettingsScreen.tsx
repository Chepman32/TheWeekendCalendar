import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';

const SettingsScreen = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [haptics, setHaptics] = useState(true);

  const themes = [
    { id: 'light', name: 'Light' },
    { id: 'dark', name: 'Dark' },
    { id: 'solar', name: 'Solar' },
    { id: 'mono', name: 'Mono' },
  ];

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'ru', name: 'Русский' },
    { code: 'sp', name: 'Español' },
    { code: 'de', name: 'Deutsch' },
    { code: 'fr', name: 'Français' },
    { code: 'por', name: 'Português' },
    { code: 'jp', name: '日本語' },
    { code: 'ch', name: '中文' },
    { code: 'ko', name: '한국어' },
    { code: 'ua', name: 'Українська' },
  ];

  const [_selectedTheme, setSelectedTheme] = useState('light');
  const [_selectedLanguage, setSelectedLanguage] = useState('en');

  const toggleDarkMode = () => setDarkMode(!darkMode);
  const toggleNotifications = () => setNotifications(!notifications);
  const toggleHaptics = () => setHaptics(!haptics);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Appearance</Text>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Dark Mode</Text>
          <Switch
            value={darkMode}
            onValueChange={toggleDarkMode}
            trackColor={{ false: '#767577', true: '#007AFF' }}
            thumbColor={darkMode ? '#f4f3f4' : '#f4f3f4'}
          />
        </View>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Theme</Text>
          <TouchableOpacity 
            style={styles.selector}
            onPress={() => {
              // In a real app, this would open a theme picker
              const nextTheme = themes[(themes.findIndex(t => t.id === _selectedTheme) + 1) % themes.length];
              setSelectedTheme(nextTheme.id);
            }}
          >
            <Text style={styles.selectorText}>
              {themes.find(t => t.id === _selectedTheme)?.name || 'Light'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Language</Text>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>App Language</Text>
          <TouchableOpacity 
            style={styles.selector}
            onPress={() => {
              // In a real app, this would open a language picker
              const nextLanguage = languages[(languages.findIndex(l => l.code === _selectedLanguage) + 1) % languages.length];
              setSelectedLanguage(nextLanguage.code);
            }}
          >
            <Text style={styles.selectorText}>
              {languages.find(l => l.code === _selectedLanguage)?.name || 'English'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Enable Notifications</Text>
          <Switch
            value={notifications}
            onValueChange={toggleNotifications}
            trackColor={{ false: '#767577', true: '#007AFF' }}
            thumbColor={notifications ? '#f4f3f4' : '#f4f3f4'}
          />
        </View>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Accessibility</Text>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Haptics</Text>
          <Switch
            value={haptics}
            onValueChange={toggleHaptics}
            trackColor={{ false: '#767577', true: '#007AFF' }}
            thumbColor={haptics ? '#f4f3f4' : '#f4f3f4'}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    backgroundColor: 'white',
    marginBottom: 20,
    padding: 20,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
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
    color: '#666',
  },
  selector: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  selectorText: {
    fontSize: 16,
    color: '#333',
  },
});

export default SettingsScreen;