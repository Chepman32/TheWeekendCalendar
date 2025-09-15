import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getLongWeekends } from '../services/holidayService';
import { Weekend } from '../types';
import useAppStore from '../store/appStore';
import { mapAppLanguageToISO639 } from '../utils/languageUtils';

const WeekendListScreen = ({ route, navigation }: any) => {
  const { countryCode } = route.params || { countryCode: 'US' };
  const [weekends, setWeekends] = useState<Weekend[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const currentYear = new Date().getFullYear();
  const { language } = useAppStore();

  // Fetch weekends on component mount or when countryCode/language changes
  useEffect(() => {
    const fetchWeekends = async () => {
      try {
        setLoading(true);
        setErrorMessage(null);
        const apiLanguage = mapAppLanguageToISO639(language);
        const fetchedWeekends = await getLongWeekends(countryCode, currentYear, apiLanguage);
        setWeekends(fetchedWeekends);
      } catch (fetchError) {
        console.error('Failed to fetch weekends:', fetchError);
        setErrorMessage('Failed to load long weekends. Please try again.');
        // Set empty array as fallback
        setWeekends([]);
      } finally {
        setLoading(false);
      }
    };

    fetchWeekends();
  }, [countryCode, currentYear, language]);

  const handleWeekendPress = (weekend: Weekend) => {
    navigation.navigate('HolidayDetail', { weekend, countryCode });
  };

  const renderWeekendItem = ({ item }: { item: Weekend }) => (
    <TouchableOpacity 
      style={styles.weekendItem}
      onPress={() => handleWeekendPress(item)}
    >
      <View style={styles.dateContainer}>
        <Text style={styles.daysCount}>{item.days} days</Text>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.holidayName}>{item.holidayName}</Text>
        <Text style={styles.dateRange}>
          {item.startDate} - {item.endDate}
        </Text>
      </View>
      {item.isLongWeekend && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Long Weekend</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading long weekends...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Long Weekends in {countryCode} ({currentYear})</Text>
      <Text style={styles.subtitle}>Plan your next vacation</Text>

      {errorMessage && (
        <Text style={styles.errorText}>
          {errorMessage}
        </Text>
      )}

      <FlatList
        data={weekends}
        keyExtractor={(item) => item.id}
        renderItem={renderWeekendItem}
        style={styles.weekendList}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {errorMessage ? 'Unable to load weekends' : 'No long weekends found for this year.'}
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
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  weekendList: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  weekendItem: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  dateContainer: {
    backgroundColor: '#007AFF',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  daysCount: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoContainer: {
    flex: 1,
  },
  holidayName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  dateRange: {
    fontSize: 14,
    color: '#666',
  },
  badge: {
    backgroundColor: '#FF9500',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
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
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});

export default WeekendListScreen;