import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { Searchbar } from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RecipeCard } from '../components/RecipeCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { getAllRecipes, getRecipesByPlantId } from '../utils/mockApi';
import { Recipe } from '../types';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

type RootStackParamList = {
    Recipes: { plantId?: string };
    RecipeDetail: { recipeId: string };
};

type RecipesScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Recipes'>;
type RecipesScreenRouteProp = RouteProp<RootStackParamList, 'Recipes'>;

interface RecipesScreenProps {
    navigation: RecipesScreenNavigationProp;
    route: RecipesScreenRouteProp;
}

export const RecipesScreen: React.FC<RecipesScreenProps> = ({ navigation, route }) => {
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const { plantId } = route.params || {};

    useEffect(() => {
        loadRecipes();
    }, [plantId]);

    useEffect(() => {
        filterRecipes();
    }, [searchQuery, recipes]);

    const loadRecipes = async () => {
        setIsLoading(true);
        try {
            const data = plantId
                ? await getRecipesByPlantId(plantId)
                : await getAllRecipes();
            setRecipes(data);
            setFilteredRecipes(data);
        } catch (error) {
            console.error('Error loading recipes:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const filterRecipes = () => {
        if (!searchQuery.trim()) {
            setFilteredRecipes(recipes);
            return;
        }

        const query = searchQuery.toLowerCase();
        const filtered = recipes.filter(
            recipe =>
                recipe.title.toLowerCase().includes(query) ||
                recipe.description.toLowerCase().includes(query) ||
                recipe.ingredients.some(ing => ing.toLowerCase().includes(query))
        );
        setFilteredRecipes(filtered);
    };

    const handleRefresh = async () => {
        setRefreshing(true);
        await loadRecipes();
        setRefreshing(false);
    };

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <View style={styles.container}>
            <View style={styles.searchHeader}>
                <Searchbar
                    placeholder="Search recipes..."
                    onChangeText={setSearchQuery}
                    value={searchQuery}
                    style={styles.searchBar}
                    iconColor="#22c55e"
                />
            </View>

            {filteredRecipes.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Icon name="food-off" size={80} color="#9ca3af" />
                    <Text style={styles.emptyTitle}>
                        No Recipes Found
                    </Text>
                    <Text style={styles.emptySubtitle}>
                        {searchQuery ? 'Try a different search term' : 'No recipes available for this plant'}
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={filteredRecipes}
                    keyExtractor={item => item.id}
                    renderItem={({ item }) => (
                        <View style={styles.cardContainer}>
                            <RecipeCard
                                recipe={item}
                                onPress={() => navigation.navigate('RecipeDetail', { recipeId: item.id })}
                            />
                        </View>
                    )}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={['#22c55e']} />
                    }
                    contentContainerStyle={styles.listContent}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9fafb', // gray-50
    },
    searchHeader: {
        padding: 16,
        backgroundColor: '#ffffff',
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb', // gray-200
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 32,
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#111827', // gray-900
        marginTop: 24,
        textAlign: 'center',
    },
    emptySubtitle: {
        fontSize: 16,
        color: '#4b5563', // gray-600
        marginTop: 12,
        textAlign: 'center',
    },
    cardContainer: {
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    searchBar: {
        elevation: 0,
        backgroundColor: '#f3f4f6',
    },
    listContent: {
        paddingBottom: 20,
    },
});
