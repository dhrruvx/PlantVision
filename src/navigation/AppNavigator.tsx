import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../context/ThemeContext';

// Screens
import { HomeScreen } from '../screens/HomeScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { RecipesScreen } from '../screens/RecipesScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { PlantDetailsScreen } from '../screens/PlantDetailsScreen';
import { RecipeDetailScreen } from '../screens/RecipeDetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Home Stack Navigator
const HomeStack = () => {
    const { paperTheme } = useTheme();

    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: paperTheme.colors.surface,
                },
                headerTintColor: paperTheme.colors.onSurface,
                headerShadowVisible: false,
            }}
        >
            <Stack.Screen
                name="HomeMain"
                component={HomeScreen}
                options={{ title: 'PlantVision' }}
            />
            <Stack.Screen
                name="PlantDetails"
                component={PlantDetailsScreen as any}
                options={{ title: 'Plant Details' }}
            />
            <Stack.Screen
                name="RecipeDetail"
                component={RecipeDetailScreen as any}
                options={{ title: 'Recipe' }}
            />
        </Stack.Navigator>
    );
};

// History Stack Navigator
const HistoryStack = () => {
    const { paperTheme } = useTheme();

    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: paperTheme.colors.surface,
                },
                headerTintColor: paperTheme.colors.onSurface,
                headerShadowVisible: false,
            }}
        >
            <Stack.Screen
                name="HistoryMain"
                component={HistoryScreen}
                options={{ title: 'Scan History' }}
            />
            <Stack.Screen
                name="PlantDetails"
                component={PlantDetailsScreen as any}
                options={{ title: 'Plant Details' }}
            />
            <Stack.Screen
                name="RecipeDetail"
                component={RecipeDetailScreen as any}
                options={{ title: 'Recipe' }}
            />
        </Stack.Navigator>
    );
};

// Recipes Stack Navigator
const RecipesStack = () => {
    const { paperTheme } = useTheme();

    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: paperTheme.colors.surface,
                },
                headerTintColor: paperTheme.colors.onSurface,
                headerShadowVisible: false,
            }}
        >
            <Stack.Screen
                name="RecipesMain"
                component={RecipesScreen as any}
                options={{ title: 'Recipes' }}
            />
            <Stack.Screen
                name="RecipeDetail"
                component={RecipeDetailScreen as any}
                options={{ title: 'Recipe' }}
            />
            <Stack.Screen
                name="PlantDetails"
                component={PlantDetailsScreen as any}
                options={{ title: 'Plant Details' }}
            />
        </Stack.Navigator>
    );
};

// Profile Stack Navigator
const ProfileStack = () => {
    const { paperTheme } = useTheme();

    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: paperTheme.colors.surface,
                },
                headerTintColor: paperTheme.colors.onSurface,
                headerShadowVisible: false,
            }}
        >
            <Stack.Screen
                name="ProfileMain"
                component={ProfileScreen}
                options={{ title: 'Profile' }}
            />
        </Stack.Navigator>
    );
};

// Main Bottom Tab Navigator
export const AppNavigator = () => {
    const { paperTheme } = useTheme();

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: string;

                    switch (route.name) {
                        case 'Home':
                            iconName = focused ? 'home' : 'home-outline';
                            break;
                        case 'History':
                            iconName = focused ? 'history' : 'history';
                            break;
                        case 'Recipes':
                            iconName = focused ? 'book' : 'book-outline';
                            break;
                        case 'Profile':
                            iconName = focused ? 'account' : 'account-outline';
                            break;
                        default:
                            iconName = 'circle';
                    }

                    return <Icon name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: '#22c55e',
                tabBarInactiveTintColor: paperTheme.colors.onSurfaceVariant,
                tabBarStyle: {
                    backgroundColor: paperTheme.colors.surface,
                    borderTopColor: paperTheme.colors.outline,
                    borderTopWidth: 1,
                    paddingBottom: 5,
                    paddingTop: 5,
                    height: 60,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                },
                headerShown: false,
            })}
        >
            <Tab.Screen name="Home" component={HomeStack} />
            <Tab.Screen name="History" component={HistoryStack} />
            <Tab.Screen name="Recipes" component={RecipesStack} />
            <Tab.Screen name="Profile" component={ProfileStack} />
        </Tab.Navigator>
    );
};
