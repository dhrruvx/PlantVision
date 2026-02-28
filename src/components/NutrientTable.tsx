import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card, ProgressBar } from 'react-native-paper';
import { Nutrient } from '../types';
import { useTheme } from '../context/ThemeContext';

interface NutrientTableProps {
    nutrients: Nutrient[];
}

export const NutrientTable: React.FC<NutrientTableProps> = ({ nutrients }) => {
    const { isDarkMode } = useTheme();

    return (
        <Card style={styles.card}>
            <Card.Content style={styles.content}>
                <Text style={[styles.title, isDarkMode && styles.titleDark]}>
                    Nutritional Information
                </Text>
                <View>
                    {nutrients.map((nutrient, index) => (
                        <View key={index} style={styles.nutrientItem}>
                            <View style={styles.nutrientHeader}>
                                <Text style={[styles.nutrientName, isDarkMode && styles.nutrientNameDark]}>
                                    {nutrient.name}
                                </Text>
                                <Text style={[styles.nutrientValue, isDarkMode && styles.nutrientValueDark]}>
                                    {nutrient.value} {nutrient.unit}
                                </Text>
                            </View>
                            <View style={styles.progressContainer}>
                                <View style={styles.progressBarWrapper}>
                                    <ProgressBar
                                        progress={Math.min(nutrient.dailyValue / 100, 1)}
                                        color="#22c55e"
                                        style={styles.progressBar}
                                    />
                                </View>
                                <Text style={[styles.dailyValue, isDarkMode && styles.dailyValueDark]}>
                                    {nutrient.dailyValue}%
                                </Text>
                            </View>
                        </View>
                    ))}
                </View>
                <Text style={[styles.footnote, isDarkMode && styles.footnoteDark]}>
                    * Percent Daily Values are based on a 2,000 calorie diet
                </Text>
            </Card.Content>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {
        marginBottom: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    content: {
        padding: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1a1a1a',
        marginBottom: 16,
    },
    titleDark: {
        color: '#ffffff',
    },
    nutrientItem: {
        marginBottom: 16,
    },
    nutrientHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    nutrientName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1f2937',
    },
    nutrientNameDark: {
        color: '#e5e7eb',
    },
    nutrientValue: {
        fontSize: 14,
        color: '#6b7280',
    },
    nutrientValueDark: {
        color: '#9ca3af',
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    progressBarWrapper: {
        flex: 1,
    },
    progressBar: {
        height: 8,
        borderRadius: 4,
    },
    dailyValue: {
        fontSize: 14,
        fontWeight: '500',
        color: '#16a34a',
        width: 48,
        textAlign: 'right',
    },
    dailyValueDark: {
        color: '#4ade80',
    },
    footnote: {
        fontSize: 12,
        fontStyle: 'italic',
        color: '#9ca3af',
        marginTop: 16,
    },
    footnoteDark: {
        color: '#6b7280',
    },
});
