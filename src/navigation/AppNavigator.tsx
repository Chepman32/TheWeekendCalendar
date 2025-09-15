import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useThemeContext } from '../components/ThemeContext';
import useTranslation from '../hooks/useTranslation';

// Import screens
import AnimatedSplashScreen from '../screens/AnimatedSplashScreen';
import HomeScreen from '../screens/HomeScreen';
import CountrySelectorScreen from '../screens/CountrySelectorScreen';
import WeekendListScreen from '../screens/WeekendListScreen';
import HolidayDetailScreen from '../screens/HolidayDetailScreen';
import SettingsScreen from '../screens/SettingsScreen';
import AboutScreen from '../screens/AboutScreen';

// Create navigators
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Main tab navigator
const MainTabs = () => {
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
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: getText('home', 'Home'),
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Countries"
        component={CountrySelectorScreen}
        options={{
          title: getText('countries', 'Countries'),
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons name={focused ? 'globe' : 'globe-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: getText('settings', 'Settings'),
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons name={focused ? 'settings' : 'settings-outline'} size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// Main app navigator
const AppNavigator = () => {
  const [showSplash, setShowSplash] = React.useState(true);

  if (showSplash) {
    return (
      <AnimatedSplashScreen onAnimationComplete={() => setShowSplash(false)} />
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: true,
          headerTintColor: '#007AFF',
        }}
      >
        <Stack.Screen 
          name="MainTabs" 
          component={MainTabs} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="WeekendList" 
          component={WeekendListScreen} 
          options={{ title: 'Long Weekends' }} 
        />
        <Stack.Screen 
          name="HolidayDetail" 
          component={HolidayDetailScreen} 
          options={{ title: 'Holiday Details' }} 
        />
        <Stack.Screen 
          name="About" 
          component={AboutScreen} 
          options={{ title: 'About' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;