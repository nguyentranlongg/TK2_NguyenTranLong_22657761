// App.tsx
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HabitListScreen from './src/screens/HabitListScreen';
import { View } from 'react-native';

export default function App() {
  return (
    <SafeAreaProvider>
      <View style={{flex:1}}>
        <HabitListScreen />
        <StatusBar style="auto" />
      </View>
    </SafeAreaProvider>
  );
}
