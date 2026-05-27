import React from 'react';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from 'expo-status-bar';

import { ContactProvider } from './src/context/ContactContext';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider>
        <ContactProvider>
          <AppNavigator />
          <StatusBar style="auto" />
        </ContactProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
