import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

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
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{
          title: 'Home',
        }} 
      />
      <Tab.Screen 
        name="Countries" 
        component={CountrySelectorScreen} 
        options={{
          title: 'Countries',
        }} 
      />
      <Tab.Screen 
        name="Settings" 
        component={SettingsScreen} 
        options={{
          title: 'Settings',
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