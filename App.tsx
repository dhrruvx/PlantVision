import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { PaperProvider } from 'react-native-paper';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from './src/context/AppContext';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { AppNavigator } from './src/navigation/AppNavigator';

const AppContent = () => {
    const { paperTheme, navigationTheme, isDarkMode } = useTheme();

    return (
        <PaperProvider theme={paperTheme}>
            <NavigationContainer theme={navigationTheme}>
                <StatusBar style={isDarkMode ? 'light' : 'dark'} />
                <AppNavigator />
            </NavigationContainer>
        </PaperProvider>
    );
};

export default function App() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <ThemeProvider>
                    <AppProvider>
                        <AppContent />
                    </AppProvider>
                </ThemeProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}
