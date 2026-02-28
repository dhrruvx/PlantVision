import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Image, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { NutrientTable } from '../components/NutrientTable';
import { RecipeCard } from '../components/RecipeCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { getPlantById, getRecipesByPlantId } from '../utils/mockApi';
import { Plant, Recipe } from '../types';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Animated, { FadeInDown } from 'react-native-reanimated';

type RootStackParamList = {
    PlantDetails: { plantId: string };
    RecipeDetail: { recipeId: string };
};

type PlantDetailsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'PlantDetails'>;
type PlantDetailsScreenRouteProp = RouteProp<RootStackParamList, 'PlantDetails'>;

interface PlantDetailsScreenProps {
    navigation: PlantDetailsScreenNavigationProp;
    route: PlantDetailsScreenRouteProp;
}

export const PlantDetailsScreen: React.FC<PlantDetailsScreenProps> = ({ navigation, route }) => {
    const [plant, setPlant] = useState<Plant | null>(null);
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const { plantId } = route.params;

    useEffect(() => {
        loadPlantDetails();
    }, [plantId]);

    const loadPlantDetails = async () => {
        setIsLoading(true);
        try {
            const [plantData, recipesData] = await Promise.all([
                getPlantById(plantId),
                getRecipesByPlantId(plantId),
            ]);

            if (plantData) {
                setPlant(plantData);
            }
            setRecipes(recipesData);
        } catch (error) {
            console.error('Error loading plant details:', error);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading || !plant) {
        return <LoadingSpinner />;
    }

    return (
        <ScrollView style={styles.container}>
            <Image
                source={{ uri: plant.image }}
                style={styles.heroImage}
                resizeMode="cover"
            />

            <Animated.View entering={FadeInDown.duration(600)} style={styles.contentContainer}>
                <Text style={styles.plantName}>
                    {plant.name}
                </Text>
                <Text style={styles.scientificName}>
                    {plant.scientificName}
                </Text>

                <View style={styles.categoryBadge}>
                    <Text style={styles.categoryText}>
                        {plant.category}
                    </Text>
                </View>

                <View style={[styles.cardWrapper, styles.descriptionCard]}>
                    <Text style={styles.sectionTitle}>
                        About
                    </Text>
                    <Text style={styles.descriptionText}>
                        {plant.description}
                    </Text>
                </View>

                <NutrientTable nutrients={plant.nutrients} />

                <View style={[styles.cardWrapper, styles.benefitsCard]}>
                    <Text style={styles.benefitsTitle}>
                        Health Benefits
                    </Text>
                    {plant.benefits.map((benefit, index) => (
                        <View key={index} style={styles.benefitItem}>
                            <Icon name="check-circle" size={20} color="#22c55e" style={{ marginRight: 12, marginTop: 2 }} />
                            <Text style={styles.benefitText}>
                                {benefit}
                            </Text>
                        </View>
                    ))}
                </View>

                {recipes.length > 0 && (
                    <View style={styles.recipesContainer}>
                        <Text style={styles.recipesTitle}>
                            Related Recipes
                        </Text>
                        {recipes.map(recipe => (
                            <RecipeCard
                                key={recipe.id}
                                recipe={recipe}
                                onPress={() => navigation.navigate('RecipeDetail', { recipeId: recipe.id })}
                            />
                        ))}
                    </View>
                )}
            </Animated.View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9fafb',
    },
    heroImage: {
        width: '100%',
        height: 320,
    },
    contentContainer: {
        padding: 24,
    },
    plantName: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 8,
    },
    scientificName: {
        fontSize: 18,
        fontStyle: 'italic',
        color: '#4b5563',
        marginBottom: 16,
    },
    categoryBadge: {
        backgroundColor: '#dcfce7',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 9999,
        alignSelf: 'flex-start',
        marginBottom: 24,
    },
    categoryText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#15803d',
    },
    cardWrapper: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 24,
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 12,
    },
    descriptionText: {
        fontSize: 16,
        color: '#374151',
        lineHeight: 24,
    },
    benefitsTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 16,
    },
    benefitItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    benefitText: {
        fontSize: 16,
        color: '#374151',
        flex: 1,
    },
    recipesContainer: {
        marginBottom: 24,
    },
    recipesTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 16,
    },
    descriptionCard: {
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    benefitsCard: {
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
});
