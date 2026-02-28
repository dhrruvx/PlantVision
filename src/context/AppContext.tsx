import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScannedPlant, Plant } from '../types';

interface AppContextType {
    scannedPlants: ScannedPlant[];
    addScannedPlant: (plant: Plant) => Promise<void>;
    clearHistory: () => Promise<void>;
    isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = '@plantvision_scanned_plants';

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [scannedPlants, setScannedPlants] = useState<ScannedPlant[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Load scanned plants from storage on mount
    useEffect(() => {
        loadScannedPlants();
    }, []);

    const loadScannedPlants = async () => {
        try {
            const stored = await AsyncStorage.getItem(STORAGE_KEY);
            if (stored) {
                setScannedPlants(JSON.parse(stored));
            }
        } catch (error) {
            console.error('Error loading scanned plants:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const addScannedPlant = async (plant: Plant) => {
        try {
            const newScan: ScannedPlant = {
                plant,
                scannedAt: new Date().toISOString(),
            };

            // Add to beginning of array (most recent first)
            const updated = [newScan, ...scannedPlants];

            // Keep only last 50 scans
            const trimmed = updated.slice(0, 50);

            setScannedPlants(trimmed);
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
        } catch (error) {
            console.error('Error saving scanned plant:', error);
        }
    };

    const clearHistory = async () => {
        try {
            setScannedPlants([]);
            await AsyncStorage.removeItem(STORAGE_KEY);
        } catch (error) {
            console.error('Error clearing history:', error);
        }
    };

    return (
        <AppContext.Provider
            value={{
                scannedPlants,
                addScannedPlant,
                clearHistory,
                isLoading,
            }}
        >
            {children}
        </AppContext.Provider>
    );
};

export const useApp = (): AppContextType => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within AppProvider');
    }
    return context;
};
