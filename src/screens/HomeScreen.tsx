import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useThemeContext } from '../components/ThemeContext';
import useTranslation from '../hooks/useTranslation';

const HomeScreen = () => {
  const navigation = useNavigation();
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

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        {getText('welcome', 'Welcome')} {getText('appName', 'The Weekend Calendar')}
      </Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        {getText('tagline', 'Plan Your Long Weekends Like a Pro')}
      </Text>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={() => {
          // Navigate to the Countries tab in the nested navigator
          navigation.navigate('MainTabs', { screen: 'Countries' });
        }}
      >
        <Text style={[styles.buttonText, { color: colors.card }]}>
          {getText('selectCountry', 'Select a Country')}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
  },
  button: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
  },
});

export default HomeScreen;