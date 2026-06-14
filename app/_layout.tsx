import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import 'react-native-reanimated';
import '../global.css';

import { initDatabase } from '@/src/data/db';

// App siempre oscura (estética terminal). Fondo negro en toda la navegación.
const NeonDark = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: '#000000', card: '#000000' },
};

export default function RootLayout() {
  useEffect(() => {
    initDatabase().catch(console.error);
  }, []);

  return (
    <SafeAreaProvider>
      <ThemeProvider value={NeonDark}>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#000000' },
          }}
        />
        <StatusBar style="light" />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
