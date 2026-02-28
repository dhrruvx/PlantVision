import React from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button } from 'react-native-paper';
import { PlantCard } from '../components/PlantCard';
import { useApp } from '../context/AppContext';
import { LoadingSpinner } from '../components/LoadingSpinner';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

type RootStackParamList = {
    PlantDetails: { plantId: string };
};

type HistoryScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'PlantDetails'>;

interface HistoryScreenProps {
    navigation: HistoryScreenNavigationProp;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({ navigation }) => {
    const { scannedPlants, clearHistory, isLoading } = useApp();
    const [refreshing, setRefreshing] = React.useState(false);

    const handleRefresh = async () => {
        setRefreshing(true);
        // Simulate refresh
        await new Promise(resolve => setTimeout(resolve, 500));
        setRefreshing(false);
    };

    const handleClearHistory = async () => {
        await clearHistory();
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins} min ago`;
        if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
        if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
        return date.toLocaleDateString();
    };

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <View style={styles.container}>
            {scannedPlants.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Icon name="history" size={80} color="#9ca3af" />
                    <Text style={styles.emptyTitle}>
                        No Scan History
                    </Text>
                    <Text style={styles.emptySubtitle}>
                        Your scanned plants will appear here
                    </Text>
                </View>
            ) : (
                <>
                    <FlatList
                        data={scannedPlants}
                        keyExtractor={(item, index) => `${item.plant.id}-${index}`}
                        renderItem={({ item }) => (
                            <View style={styles.cardContainer}>
                                <View style={styles.dateContainer}>
                                    <Text style={styles.dateText}>
                                        Scanned {formatDate(item.scannedAt)}
                                    </Text>
                                </View>
                                <PlantCard
                                    plant={item.plant}
                                    onPress={() => navigation.navigate('PlantDetails', { plantId: item.plant.id })}
                                />
                            </View>
                        )}
                        refreshControl={
                            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={['#22c55e']} />
                        }
                        contentContainerStyle={styles.listContent}
                    />
                    <View style={styles.footer}>
                        <Button
                            mode="outlined"
                            onPress={handleClearHistory}
                            icon={() => <Icon name="delete-outline" size={20} color="#ef4444" />}
                            textColor="#ef4444"
                            style={styles.clearButton}
                        >
                            Clear All History
                        </Button>
                    </View>
                </>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9fafb', // gray-50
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
    dateContainer: {
        marginBottom: 8,
    },
    dateText: {
        fontSize: 12,
        color: '#6b7280', // gray-500
    },
    footer: {
        padding: 16,
        backgroundColor: '#ffffff',
        borderTopWidth: 1,
        borderTopColor: '#e5e7eb', // gray-200
    },
    listContent: {
        paddingBottom: 20,
    },
    clearButton: {
        borderColor: '#ef4444',
        borderWidth: 1,
    },
});
