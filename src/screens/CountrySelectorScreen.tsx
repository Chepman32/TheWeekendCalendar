import React, { useState } from 'react';
import { Text, StyleSheet, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeContext } from '../components/ThemeContext';
import useTranslation from '../hooks/useTranslation';

// Sample country data - in a real app this would come from an API
const countries = [
  { code: 'US', translationKey: 'country_US' },
  { code: 'GB', translationKey: 'country_GB' },
  { code: 'DE', translationKey: 'country_DE' },
  { code: 'FR', translationKey: 'country_FR' },
  { code: 'JP', translationKey: 'country_JP' },
  { code: 'AU', translationKey: 'country_AU' },
  { code: 'CA', translationKey: 'country_CA' },
  { code: 'BR', translationKey: 'country_BR' },
  { code: 'IN', translationKey: 'country_IN' },
  { code: 'CN', translationKey: 'country_CN' },
];

const CountrySelectorScreen = ({ navigation }: any) => {
  const { colors } = useThemeContext();
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<{code: string, translationKey: string} | null>(null);

  // Safely get translations with fallbacks
  const getText = (key: string, fallback: string = key) => {
    try {
      return t ? t(key) : fallback;
    } catch (error) {
      console.warn('Translation error for key:', key, error);
      return fallback;
    }
  };

  // Get translated country name
  const getCountryName = (country: {code: string, translationKey: string}) => {
    return getText(country.translationKey, country.code);
  };

  const filteredCountries = countries.filter(country =>
    getCountryName(country).toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCountrySelect = (country: {code: string, translationKey: string}) => {
    setSelectedCountry(country);
    // Navigate to weekend list with selected country
    navigation.navigate('WeekendList', { countryCode: country.code });
  };

  const renderCountryItem = ({ item }: { item: {code: string, translationKey: string} }) => (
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
      <Text style={[styles.countryName, { color: colors.text }]}>{getCountryName(item)}</Text>
      <Text style={[styles.countryCode, { color: colors.textSecondary }]}>{item.code}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>{getText('selectCountry', 'Select a Country')}</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        {getText('searchCountries', 'Search countries...')}
      </Text>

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
      />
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
    marginBottom: 5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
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
});

export default CountrySelectorScreen;