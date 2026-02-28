import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { Chip } from 'react-native-paper';
import { RouteProp } from '@react-navigation/native';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { getRecipeById, getPlantById } from '../utils/mockApi';
import { Recipe, Plant } from '../types';
import { WebView } from 'react-native-webview';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

type RootStackParamList = {
    RecipeDetail: { recipeId: string };
};

type RecipeDetailScreenRouteProp = RouteProp<RootStackParamList, 'RecipeDetail'>;

interface RecipeDetailScreenProps {
    route: RecipeDetailScreenRouteProp;
}

const { width } = Dimensions.get('window');

export const RecipeDetailScreen: React.FC<RecipeDetailScreenProps> = ({ route }) => {
    const [recipe, setRecipe] = useState<Recipe | null>(null);
    const [plant, setPlant] = useState<Plant | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const { recipeId } = route.params;

    useEffect(() => {
        loadRecipeDetails();
    }, [recipeId]);

    const loadRecipeDetails = async () => {
        setIsLoading(true);
        try {
            const recipeData = await getRecipeById(recipeId);

            if (recipeData) {
                setRecipe(recipeData);
                const plantData = await getPlantById(recipeData.plantId);
                setPlant(plantData || null);
            }
        } catch (error) {
            console.error('Error loading recipe details:', error);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading || !recipe) {
        return <LoadingSpinner />;
    }

    const youtubeEmbedUrl = `https://www.youtube.com/embed/${recipe.videoUrl}`;

    return (
        <ScrollView style={styles.container}>
            {/* Video Player */}
            <View style={styles.videoContainer}>
                <WebView
                    source={{ uri: youtubeEmbedUrl }}
                    style={styles.video}
                    allowsFullscreenVideo
                />
            </View>

            <View style={styles.contentContainer}>
                {/* Recipe Title */}
                <Text style={styles.recipeTitle}>
                    {recipe.title}
                </Text>

                {/* Recipe Meta Info */}
                <View style={styles.metaContainer}>
                    <Chip icon={() => <Icon name="clock-outline" size={16} />} style={styles.chip}>
                        {recipe.duration}
                    </Chip>
                    <Chip icon={() => <Icon name="chef-hat" size={16} />} style={styles.chip}>
                        {recipe.difficulty}
                    </Chip>
                    <Chip icon={() => <Icon name="account-group" size={16} />} style={styles.chip}>
                        {recipe.servings} servings
                    </Chip>
                </View>

                {/* Description */}
                <View style={[styles.cardWrapper, styles.card]}>
                    <Text style={styles.sectionTitle}>
                        Description
                    </Text>
                    <Text style={styles.descriptionText}>
                        {recipe.description}
                    </Text>
                </View>

                {/* Ingredients */}
                <View style={[styles.cardWrapper, styles.card]}>
                    <Text style={styles.sectionTitle}>
                        Ingredients
                    </Text>
                    {recipe.ingredients.map((ingredient, index) => (
                        <View key={index} style={styles.ingredientItem}>
                            <Icon name="circle-small" size={24} color="#22c55e" />
                            <Text style={styles.ingredientText}>
                                {ingredient}
                            </Text>
                        </View>
                    ))}
                </View>

                {/* Related Plant Info */}
                {plant && (
                    <View style={[styles.plantCardWrapper, styles.plantCard]}>
                        <View style={styles.plantHeaderRow}>
                            <Icon name="leaf" size={24} color="#22c55e" />
                            <Text style={styles.plantHeaderTitle}>
                                Main Ingredient
                            </Text>
                        </View>
                        <Text style={styles.plantName}>
                            {plant.name}
                        </Text>
                        <Text style={styles.plantScientificName}>
                            {plant.scientificName}
                        </Text>
                        <Text style={styles.plantDescription} numberOfLines={3}>
                            {plant.description}
                        </Text>
                    </View>
                )}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9fafb',
    },
    contentContainer: {
        padding: 24,
    },
    recipeTitle: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 16,
    },
    metaContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 24,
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
    ingredientItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    ingredientText: {
        fontSize: 16,
        color: '#374151',
        marginLeft: 8,
    },
    plantCardWrapper: {
        backgroundColor: '#f0fdf4',
        borderRadius: 16,
        padding: 24,
        marginBottom: 24,
    },
    plantHeaderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    plantHeaderTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#111827',
        marginLeft: 8,
    },
    plantName: {
        fontSize: 20,
        fontWeight: '600',
        color: '#15803d',
        marginBottom: 4,
    },
    plantScientificName: {
        fontSize: 14,
        fontStyle: 'italic',
        color: '#4b5563',
        marginBottom: 12,
    },
    plantDescription: {
        fontSize: 14,
        color: '#374151',
    },
    videoContainer: {
        width: width,
        height: width * 9 / 16, // 16:9 aspect ratio
        backgroundColor: '#000',
    },
    video: {
        flex: 1,
    },
    chip: {
        backgroundColor: '#f3f4f6',
    },
    card: {
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    plantCard: {
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
});
