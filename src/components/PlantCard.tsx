import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Card } from 'react-native-paper';
import { Plant } from '../types';
import { useTheme } from '../context/ThemeContext';

interface PlantCardProps {
    plant: Plant;
    onPress: () => void;
}

export const PlantCard: React.FC<PlantCardProps> = ({ plant, onPress }) => {
    const { isDarkMode } = useTheme();

    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
            <Card style={styles.card}>
                <Image
                    source={{ uri: plant.image }}
                    style={styles.image}
                    resizeMode="cover"
                />
                <Card.Content style={styles.content}>
                    <Text style={[styles.name, isDarkMode && styles.nameDark]}>
                        {plant.name}
                    </Text>
                    <Text style={[styles.scientificName, isDarkMode && styles.scientificNameDark]}>
                        {plant.scientificName}
                    </Text>
                    <View style={[styles.categoryBadge, isDarkMode && styles.categoryBadgeDark]}>
                        <Text style={[styles.categoryText, isDarkMode && styles.categoryTextDark]}>
                            {plant.category}
                        </Text>
                    </View>
                </Card.Content>
            </Card>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        marginBottom: 16,
        overflow: 'hidden',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    image: {
        width: '100%',
        height: 192,
    },
    content: {
        padding: 16,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1a1a1a',
        marginBottom: 4,
    },
    nameDark: {
        color: '#ffffff',
    },
    scientificName: {
        fontSize: 14,
        fontStyle: 'italic',
        color: '#6b7280',
        marginBottom: 12,
    },
    scientificNameDark: {
        color: '#9ca3af',
    },
    categoryBadge: {
        backgroundColor: '#dcfce7',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 16,
        alignSelf: 'flex-start',
    },
    categoryBadgeDark: {
        backgroundColor: '#166534',
    },
    categoryText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#15803d',
    },
    categoryTextDark: {
        color: '#86efac',
    },
});
