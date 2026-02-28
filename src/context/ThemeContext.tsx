import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from 'react-native';
import { MD3DarkTheme, MD3LightTheme, adaptNavigationTheme } from 'react-native-paper';
import { DefaultTheme as NavigationDefaultTheme, DarkTheme as NavigationDarkTheme } from '@react-navigation/native';

const THEME_STORAGE_KEY = '@plantvision_theme';

interface ThemeContextType {
    isDarkMode: boolean;
    toggleTheme: () => void;
    paperTheme: typeof MD3LightTheme;
    navigationTheme: typeof NavigationDefaultTheme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const customLightColors = {
    primary: '#22c55e',
    primaryContainer: '#dcfce7',
    secondary: '#16a34a',
    secondaryContainer: '#bbf7d0',
    tertiary: '#15803d',
    tertiaryContainer: '#86efac',
    surface: '#ffffff',
    surfaceVariant: '#f0fdf4',
    background: '#fafafa',
    error: '#ef4444',
    errorContainer: '#fee2e2',
    onPrimary: '#ffffff',
    onPrimaryContainer: '#14532d',
    onSecondary: '#ffffff',
    onSecondaryContainer: '#14532d',
    onTertiary: '#ffffff',
    onTertiaryContainer: '#14532d',
    onSurface: '#1a1a1a',
    onSurfaceVariant: '#4a4a4a',
    onError: '#ffffff',
    onErrorContainer: '#7f1d1d',
    onBackground: '#1a1a1a',
    outline: '#d1d5db',
    outlineVariant: '#e5e7eb',
    inverseSurface: '#1f2937',
    inverseOnSurface: '#f9fafb',
    inversePrimary: '#4ade80',
    shadow: '#000000',
    scrim: '#000000',
    backdrop: 'rgba(0, 0, 0, 0.4)',
    elevation: {
        level0: 'transparent',
        level1: '#f9fafb',
        level2: '#f3f4f6',
        level3: '#e5e7eb',
        level4: '#d1d5db',
        level5: '#9ca3af',
    },
    surfaceDisabled: 'rgba(26, 26, 26, 0.12)',
    onSurfaceDisabled: 'rgba(26, 26, 26, 0.38)',
};

const customDarkColors = {
    primary: '#4ade80',
    primaryContainer: '#166534',
    secondary: '#86efac',
    secondaryContainer: '#15803d',
    tertiary: '#bbf7d0',
    tertiaryContainer: '#14532d',
    surface: '#1a1a1a',
    surfaceVariant: '#1f2937',
    background: '#0f0f0f',
    error: '#f87171',
    errorContainer: '#7f1d1d',
    onPrimary: '#14532d',
    onPrimaryContainer: '#dcfce7',
    onSecondary: '#14532d',
    onSecondaryContainer: '#dcfce7',
    onTertiary: '#14532d',
    onTertiaryContainer: '#dcfce7',
    onSurface: '#f5f5f5',
    onSurfaceVariant: '#d1d5db',
    onError: '#7f1d1d',
    onErrorContainer: '#fee2e2',
    onBackground: '#f5f5f5',
    outline: '#4b5563',
    outlineVariant: '#374151',
    inverseSurface: '#f9fafb',
    inverseOnSurface: '#1f2937',
    inversePrimary: '#22c55e',
    shadow: '#000000',
    scrim: '#000000',
    backdrop: 'rgba(0, 0, 0, 0.6)',
    elevation: {
        level0: 'transparent',
        level1: '#1f2937',
        level2: '#374151',
        level3: '#4b5563',
        level4: '#6b7280',
        level5: '#9ca3af',
    },
    surfaceDisabled: 'rgba(245, 245, 245, 0.12)',
    onSurfaceDisabled: 'rgba(245, 245, 245, 0.38)',
};

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const systemColorScheme = useColorScheme();
    const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === 'dark');

    useEffect(() => {
        loadThemePreference();
    }, []);

    const loadThemePreference = async () => {
        try {
            const stored = await AsyncStorage.getItem(THEME_STORAGE_KEY);
            if (stored !== null) {
                setIsDarkMode(stored === 'dark');
            }
        } catch (error) {
            console.error('Error loading theme preference:', error);
        }
    };

    const toggleTheme = async () => {
        try {
            const newMode = !isDarkMode;
            setIsDarkMode(newMode);
            await AsyncStorage.setItem(THEME_STORAGE_KEY, newMode ? 'dark' : 'light');
        } catch (error) {
            console.error('Error saving theme preference:', error);
        }
    };

    const paperTheme = isDarkMode
        ? { ...MD3DarkTheme, colors: customDarkColors }
        : { ...MD3LightTheme, colors: customLightColors };

    const { LightTheme, DarkTheme } = adaptNavigationTheme({
        reactNavigationLight: NavigationDefaultTheme,
        reactNavigationDark: NavigationDarkTheme,
    });

    const navigationTheme = isDarkMode
        ? { ...DarkTheme, colors: { ...DarkTheme.colors, ...customDarkColors } }
        : { ...LightTheme, colors: { ...LightTheme.colors, ...customLightColors } };

    return (
        <ThemeContext.Provider
            value={{
                isDarkMode,
                toggleTheme,
                paperTheme,
                navigationTheme,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = (): ThemeContextType => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
};
