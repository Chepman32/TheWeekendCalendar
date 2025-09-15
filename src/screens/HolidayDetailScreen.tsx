import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HolidayDetailScreen = ({ route }: any) => {
  const { weekend, countryCode } = route.params || {};

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
        <Text style={styles.holidayName}>{weekend?.holidayName}</Text>
        <Text style={styles.countryCode}>{countryCode}</Text>
      </View>

      <View style={styles.detailCard}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Start Date</Text>
          <Text style={styles.detailValue}>{formatDate(weekend?.startDate)}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>End Date</Text>
          <Text style={styles.detailValue}>{formatDate(weekend?.endDate)}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Total Days</Text>
          <Text style={styles.detailValue}>{weekend?.days} days</Text>
        </View>

        {weekend?.isLongWeekend && (
          <View style={styles.badgeContainer}>
            <Text style={styles.badge}>Long Weekend</Text>
          </View>
        )}
      </View>

      <View style={styles.descriptionContainer}>
        <Text style={styles.sectionTitle}>About This Holiday</Text>
        <Text style={styles.description}>
          This holiday is celebrated in {countryCode} and provides an excellent 
          opportunity for a long weekend getaway. Plan your trip in advance to 
          make the most of this extended break.
        </Text>
      </View>

      <View style={styles.planningTips}>
        <Text style={styles.sectionTitle}>Planning Tips</Text>
        <Text style={styles.tip}>• Book accommodations early</Text>
        <Text style={styles.tip}>• Check for special events in the area</Text>
        <Text style={styles.tip}>• Consider travel insurance</Text>
        <Text style={styles.tip}>• Pack appropriately for the season</Text>
      </View>

      <TouchableOpacity style={styles.planButton}>
        <Text style={styles.planButtonText}>Plan This Trip</Text>
      </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: 'white',
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  holidayName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  countryCode: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  detailCard: {
    backgroundColor: 'white',
    margin: 20,
    padding: 20,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  detailLabel: {
    fontSize: 16,
    color: '#666',
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  badgeContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  badge: {
    backgroundColor: '#FF9500',
    color: 'white',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 15,
    overflow: 'hidden',
  },
  descriptionContainer: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  planningTips: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 10,
  },
  tip: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
    lineHeight: 24,
  },
  planButton: {
    backgroundColor: '#007AFF',
    margin: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  planButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default HolidayDetailScreen;