import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Card } from 'react-native-paper';
import { Recipe } from '../types';
import { useTheme } from '../context/ThemeContext';

interface RecipeCardProps {
    recipe: Recipe;
    onPress: () => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onPress }) => {
    const { isDarkMode } = useTheme();

    const getDifficultyStyle = (difficulty: string) => {
        switch (difficulty.toLowerCase()) {
            case 'easy':
                return isDarkMode ? styles.difficultyEasyDark : styles.difficultyEasy;
            case 'medium':
                return isDarkMode ? styles.difficultyMediumDark : styles.difficultyMedium;
            case 'hard':
                return isDarkMode ? styles.difficultyHardDark : styles.difficultyHard;
            default:
                return styles.difficultyEasy;
        }
    };

    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
            <Card style={styles.card}>
                <View style={styles.container}>
                    <Image
                        source={{ uri: recipe.thumbnail }}
                        style={styles.thumbnail}
                        resizeMode="cover"
                    />
                    <Card.Content style={styles.content}>
                        <View>
                            <Text style={[styles.title, isDarkMode && styles.titleDark]} numberOfLines={2}>
                                {recipe.title}
                            </Text>
                            <Text style={[styles.description, isDarkMode && styles.descriptionDark]} numberOfLines={2}>
                                {recipe.description}
                            </Text>
                        </View>
                        <View style={styles.metaContainer}>
                            <View style={[styles.badge, getDifficultyStyle(recipe.difficulty)]}>
                                <Text style={styles.badgeText}>{recipe.difficulty}</Text>
                            </View>
                            <View style={[styles.badge, isDarkMode ? styles.durationBadgeDark : styles.durationBadge]}>
                                <Text style={styles.badgeText}>{recipe.duration}</Text>
                            </View>
                            <View style={[styles.badge, isDarkMode ? styles.servingsBadgeDark : styles.servingsBadge]}>
                                <Text style={styles.badgeText}>{recipe.servings} servings</Text>
                            </View>
                        </View>
                    </Card.Content>
                </View>
            </Card>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        marginBottom: 16,
        overflow: 'hidden',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
    },
    container: {
        flexDirection: 'row',
    },
    thumbnail: {
        width: 128,
        height: 128,
    },
    content: {
        flex: 1,
        padding: 16,
        justifyContent: 'space-between',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1a1a1a',
        marginBottom: 8,
    },
    titleDark: {
        color: '#ffffff',
    },
    description: {
        fontSize: 14,
        color: '#6b7280',
        marginBottom: 12,
    },
    descriptionDark: {
        color: '#9ca3af',
    },
    metaContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '600',
    },
    difficultyEasy: {
        backgroundColor: '#dcfce7',
    },
    difficultyEasyDark: {
        backgroundColor: '#166534',
    },
    difficultyMedium: {
        backgroundColor: '#fef3c7',
    },
    difficultyMediumDark: {
        backgroundColor: '#854d0e',
    },
    difficultyHard: {
        backgroundColor: '#fee2e2',
    },
    difficultyHardDark: {
        backgroundColor: '#7f1d1d',
    },
    durationBadge: {
        backgroundColor: '#dbeafe',
    },
    durationBadgeDark: {
        backgroundColor: '#1e3a8a',
    },
    servingsBadge: {
        backgroundColor: '#e9d5ff',
    },
    servingsBadgeDark: {
        backgroundColor: '#581c87',
    },
});
