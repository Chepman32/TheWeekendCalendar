import React from 'react';
import { View, Text, StyleSheet, ScrollView, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const AboutScreen = () => {
  const openLink = (url: string) => {
    Linking.openURL(url).catch(err => console.error("Failed to open URL:", err));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.appName}>The Weekend Calendar</Text>
        <Text style={styles.tagline}>Plan Your Long Weekends Like a Pro</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About This App</Text>
        <Text style={styles.description}>
          The Weekend Calendar helps you discover upcoming public holidays and plan your long weekends around the world. 
          Whether you're a traveler, remote worker, or just someone who loves extended breaks, this app is designed for you.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Features</Text>
        <Text style={styles.feature}>• View long weekends for any country</Text>
        <Text style={styles.feature}>• Get notified about upcoming holidays</Text>
        <Text style={styles.feature}>• Plan trips around extended breaks</Text>
        <Text style={styles.feature}>• Save your favorite holidays</Text>
        <Text style={styles.feature}>• Dark mode and multiple themes</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data Source</Text>
        <Text style={styles.description}>
          Holiday data is provided by the Nager.Date API, a free public API that provides worldwide holiday information.
        </Text>
        <Text 
          style={styles.link}
          onPress={() => openLink('https://date.nager.at')}
        >
          https://date.nager.at
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Us</Text>
        <Text style={styles.description}>
          Have questions or feedback? We'd love to hear from you!
        </Text>
        <Text 
          style={styles.link}
          onPress={() => openLink('mailto:support@theweekendcalendar.com')}
        >
          support@theweekendcalendar.com
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Version</Text>
        <Text style={styles.version}>1.0.0</Text>
      </View>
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
    padding: 30,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  tagline: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  section: {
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
    marginBottom: 10,
  },
  feature: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 5,
    marginLeft: 10,
  },
  link: {
    fontSize: 16,
    color: '#007AFF',
    textDecorationLine: 'underline',
    marginTop: 5,
  },
  version: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});

export default AboutScreen;