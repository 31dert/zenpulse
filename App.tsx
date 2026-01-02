import React from 'react';
import { PremiumProvider } from './context/PremiumContext';
import AppNavigator from './navigation/AppNavigator';

export default function App() {
  return (
    <PremiumProvider>
      <AppNavigator />
    </PremiumProvider>
  );
}
