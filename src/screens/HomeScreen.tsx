import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { Button } from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CameraButton } from '../components/CameraButton';
import { NutrientTable } from '../components/NutrientTable';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { getRandomPlant } from '../utils/mockApi';
import { useApp } from '../context/AppContext';
import { Plant } from '../types';
import { Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

type RootStackParamList = {
    Home: undefined;
    Recipes: { plantId?: string };
    PlantDetails: { plantId: string };
};

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface HomeScreenProps {
    navigation: HomeScreenNavigationProp;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
    const [currentPlant, setCurrentPlant] = useState<Plant | null>(null);
    const [isScanning, setIsScanning] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const { addScannedPlant } = useApp();

    const handleScan = async () => {
        setIsScanning(true);
        try {
            const plant = await getRandomPlant();
            setCurrentPlant(plant);
            await addScannedPlant(plant);
        } catch (error) {
            console.error('Error scanning plant:', error);
        } finally {
            setIsScanning(false);
        }
    };

    const handleRefresh = async () => {
        setRefreshing(true);
        setCurrentPlant(null);
        setRefreshing(false);
    };

    const handleSeeRecipes = () => {
        if (currentPlant) {
            navigation.navigate('Recipes', { plantId: currentPlant.id });
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={['#22c55e']} />
                }
            >
                {!currentPlant && !isScanning && (
                    <View style={styles.emptyContainer}>
                        <Icon name="leaf" size={80} color="#22c55e" />
                        <Text style={styles.welcomeTitle}>
                            Welcome to PlantVision
                        </Text>
                        <Text style={styles.welcomeSubtitle}>
                            Tap the camera button below to scan a plant and discover its nutritional benefits
                        </Text>
                    </View>
                )}

                {isScanning && (
                    <View style={styles.scanningContainer}>
                        <LoadingSpinner />
                        <Text style={styles.scanningText}>
                            Scanning plant...
                        </Text>
                    </View>
                )}

                {currentPlant && !isScanning && (
                    <View style={styles.contentContainer}>
                        <View style={[styles.imageCardWrapper, styles.imageCard]}>
                            <Image
                                source={{ uri: currentPlant.image }}
                                style={styles.plantImage}
                                resizeMode="cover"
                            />
                            <View style={styles.detailsContainer}>
                                <Text style={styles.plantTitle}>
                                    {currentPlant.name}
                                </Text>
                                <Text style={styles.scientificName}>
                                    {currentPlant.scientificName}
                                </Text>
                                <View style={styles.categoryBadge}>
                                    <Text style={styles.categoryText}>
                                        {currentPlant.category}
                                    </Text>
                                </View>
                                <Text style={styles.descriptionText}>
                                    {currentPlant.description}
                                </Text>
                            </View>
                        </View>

                        <NutrientTable nutrients={currentPlant.nutrients} />

                        <View style={[styles.benefitsWrapper, styles.benefitsCard]}>
                            <Text style={styles.benefitsTitle}>
                                Health Benefits
                            </Text>
                            {currentPlant.benefits.map((benefit, index) => (
                                <View key={index} style={styles.benefitItem}>
                                    <Icon name="check-circle" size={20} color="#22c55e" style={{ marginRight: 12, marginTop: 2 }} />
                                    <Text style={styles.benefitText}>
                                        {benefit}
                                    </Text>
                                </View>
                            ))}
                        </View>

                        <Button
                            mode="contained"
                            onPress={handleSeeRecipes}
                            icon={() => <Icon name="book-open-variant" size={20} color="#fff" />}
                            style={styles.recipesButton}
                            labelStyle={styles.recipesButtonLabel}
                        >
                            See Recipes
                        </Button>
                    </View>
                )}
            </ScrollView>

            <CameraButton onPress={handleScan} loading={isScanning} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9fafb',
    },
    scrollView: {
        flex: 1,
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 32,
    },
    welcomeTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#111827',
        marginTop: 24,
        textAlign: 'center',
    },
    welcomeSubtitle: {
        fontSize: 16,
        color: '#4b5563',
        marginTop: 12,
        textAlign: 'center',
    },
    scanningContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 32,
    },
    scanningText: {
        fontSize: 18,
        color: '#374151',
        marginTop: 16,
    },
    contentContainer: {
        padding: 16,
    },
    imageCardWrapper: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 16,
    },
    plantImage: {
        width: '100%',
        height: 288,
    },
    detailsContainer: {
        padding: 24,
    },
    plantTitle: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 8,
    },
    scientificName: {
        fontSize: 16,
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
        marginBottom: 16,
    },
    categoryText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#15803d',
    },
    descriptionText: {
        fontSize: 16,
        color: '#374151',
        lineHeight: 24,
    },
    benefitsWrapper: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 24,
        marginBottom: 16,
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
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 100,
    },
    imageCard: {
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    benefitsCard: {
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    recipesButton: {
        backgroundColor: '#22c55e',
        paddingVertical: 8,
        borderRadius: 12,
    },
    recipesButtonLabel: {
        fontSize: 16,
        fontWeight: '600',
    },
});
