import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Sample weekend data - in a real app this would come from an API
const sampleWeekends = [
  {
    id: '1',
    startDate: '2025-10-10',
    endDate: '2025-10-13',
    days: 4,
    holidayName: 'Indigenous People\'s Day',
    isLongWeekend: true,
  },
  {
    id: '2',
    startDate: '2025-11-27',
    endDate: '2025-11-30',
    days: 4,
    holidayName: 'Thanksgiving',
    isLongWeekend: true,
  },
  {
    id: '3',
    startDate: '2025-12-24',
    endDate: '2025-12-26',
    days: 3,
    holidayName: 'Christmas',
    isLongWeekend: true,
  },
];

const WeekendListScreen = ({ route, navigation }: any) => {
  const { countryCode } = route.params || { countryCode: 'US' };
  const [weekends] = useState(sampleWeekends);

  const handleWeekendPress = (weekend: any) => {
    navigation.navigate('HolidayDetail', { weekend, countryCode });
  };

  const renderWeekendItem = ({ item }: { item: any }) => (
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

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Long Weekends in {countryCode}</Text>
      <Text style={styles.subtitle}>Plan your next vacation</Text>
      
      <FlatList
        data={weekends}
        keyExtractor={(item) => item.id}
        renderItem={renderWeekendItem}
        style={styles.weekendList}
        contentContainerStyle={styles.listContent}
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
});

export default WeekendListScreen;