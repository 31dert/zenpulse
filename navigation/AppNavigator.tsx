import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { usePremium } from '../context/PremiumContext';
import PaywallScreen from '../screens/PaywallScreen';
import MeditationHomeScreen from '../screens/MeditationHomeScreen';
import AffirmationScreen from '../screens/AffirmationScreen';
import { MoodLevel } from '../constants/affirmations';

export type RootStackParamList = {
  Paywall: undefined;
  MeditationHome: undefined;
  Affirmation: {
    mood: MoodLevel;
    affirmation: string;
    fromAPI: boolean;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const { isPremium } = usePremium();

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={isPremium ? 'MeditationHome' : 'Paywall'}
        screenOptions={{
          headerShown: false,
          animation: 'fade',
        }}
      >
        <Stack.Screen name="Paywall" component={PaywallScreen} />
        <Stack.Screen name="MeditationHome" component={MeditationHomeScreen} />
        <Stack.Screen 
          name="Affirmation" 
          component={AffirmationScreen}
          options={{
            animation: 'slide_from_bottom',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
