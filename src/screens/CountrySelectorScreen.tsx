import React, { useState, useEffect } from 'react';
import { Text, StyleSheet, TextInput, FlatList, TouchableOpacity, ActivityIndicator, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeContext } from '../components/ThemeContext';
import useTranslation from '../hooks/useTranslation';
import { getCountries } from '../services/holidayService';
import { Country } from '../types';
import useAppStore from '../store/appStore';
import { mapAppLanguageToISO639 } from '../utils/languageUtils';

const CountrySelectorScreen = ({ navigation }: any) => {
  const { colors } = useThemeContext();
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { language } = useAppStore();

  // Fetch countries on component mount or when language changes
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        setErrorMessage(null);
        const apiLanguage = mapAppLanguageToISO639(language);
        const fetchedCountries = await getCountries(apiLanguage);
        setCountries(fetchedCountries);
      } catch (fetchError) {
        console.error('Failed to fetch countries:', fetchError);
        setErrorMessage('Failed to load countries. Please try again.');
        // Fallback to sample countries
        setCountries([
          { code: 'US', name: 'United States' },
          { code: 'GB', name: 'United Kingdom' },
          { code: 'DE', name: 'Germany' },
          { code: 'FR', name: 'France' },
          { code: 'JP', name: 'Japan' },
          { code: 'AU', name: 'Australia' },
          { code: 'CA', name: 'Canada' },
          { code: 'BR', name: 'Brazil' },
          { code: 'IN', name: 'India' },
          { code: 'CN', name: 'China' },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, [language]);

  // Safely get translations with fallbacks
  const getText = (key: string, fallback: string = key) => {
    try {
      return t ? t(key) : fallback;
    } catch (error) {
      console.warn('Translation error for key:', key, error);
      return fallback;
    }
  };

  const filteredCountries = countries.filter(country => {
    // Use API-provided country name (already localized) as primary source
    const displayName = country.name;
    return displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
           country.code.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
    // Navigate to weekend list with selected country
    navigation.navigate('WeekendList', { countryCode: country.code });
  };

  const renderCountryItem = ({ item }: { item: Country }) => {
    // Use API-provided country name (already localized) as primary source
    const displayName = item.name;
    
    return (
      <TouchableOpacity
        style={[
          styles.countryItem,
          {
            backgroundColor: colors.card,
            borderColor: selectedCountry?.code === item.code ? colors.primary : colors.border
          }
        ]}
        onPress={() => handleCountrySelect(item)}
      >
        <Text style={[styles.countryName, { color: colors.text }]}>{displayName}</Text>
        <Text style={[styles.countryCode, { color: colors.textSecondary }]}>{item.code}</Text>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.loadingText, { color: colors.textSecondary }]}>Loading countries...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>{getText('selectCountry', 'Select a Country')}</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        {getText('searchCountries', 'Search countries...')}
      </Text>

      {errorMessage && (
        <Text style={styles.errorText}>
          {errorMessage}
        </Text>
      )}

      <TextInput
        style={[styles.searchInput, {
          backgroundColor: colors.card,
          borderColor: colors.border,
          color: colors.text
        }]}
        placeholder={getText('searchCountries', 'Search countries...')}
        placeholderTextColor={colors.textSecondary}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <FlatList
        data={filteredCountries}
        keyExtractor={(item) => item.code}
        renderItem={renderCountryItem}
        style={styles.countryList}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              {searchQuery ? 'No countries found matching your search.' : 'No countries available.'}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  errorText: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 10,
    padding: 10,
    backgroundColor: 'rgba(255, 107, 107, 0.1)',
    borderRadius: 5,
    color: '#ff6b6b',
  },
  searchInput: {
    height: 50,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 16,
  },
  countryList: {
    flex: 1,
  },
  countryItem: {
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth: 1,
  },
  countryName: {
    fontSize: 18,
    fontWeight: '500',
  },
  countryCode: {
    fontSize: 16,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
  },
});

export default CountrySelectorScreen;