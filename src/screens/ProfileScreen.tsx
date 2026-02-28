import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image } from 'react-native';
import { List, Switch, Button, Avatar } from 'react-native-paper';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export const ProfileScreen: React.FC = () => {
    const { isDarkMode, toggleTheme } = useTheme();
    const { clearHistory, scannedPlants } = useApp();
    const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);

    const handleClearHistory = async () => {
        await clearHistory();
    };

    return (
        <ScrollView style={styles.container}>
            {/* Profile Header */}
            <View style={styles.header}>
                <Avatar.Icon
                    size={100}
                    icon="account"
                    style={styles.avatar}
                />
                <Text style={styles.headerTitle}>
                    Plant Enthusiast
                </Text>
                <Text style={styles.headerSubtitle}>
                    demo@plantvision.app
                </Text>
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                        {scannedPlants.length} Plants Scanned
                    </Text>
                </View>
            </View>

            {/* Settings Section */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>
                    Settings
                </Text>

                <View style={styles.sectionContent}>
                    <List.Item
                        title="Dark Mode"
                        description="Toggle dark theme"
                        left={props => <List.Icon {...props} icon="theme-light-dark" color="#22c55e" />}
                        right={() => (
                            <Switch
                                value={isDarkMode}
                                onValueChange={toggleTheme}
                                color="#22c55e"
                            />
                        )}
                    />

                    <List.Item
                        title="Notifications"
                        description="Enable push notifications"
                        left={props => <List.Icon {...props} icon="bell" color="#22c55e" />}
                        right={() => (
                            <Switch
                                value={notificationsEnabled}
                                onValueChange={setNotificationsEnabled}
                                color="#22c55e"
                            />
                        )}
                    />
                </View>
            </View>

            {/* Data Section */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>
                    Data
                </Text>

                <View style={styles.sectionContent}>
                    <List.Item
                        title="Clear Scan History"
                        description={`${scannedPlants.length} scanned plants`}
                        left={props => <List.Icon {...props} icon="delete" color="#ef4444" />}
                        onPress={handleClearHistory}
                    />
                </View>
            </View>

            {/* About Section */}
            <View style={[styles.section, styles.lastSection]}>
                <Text style={styles.sectionTitle}>
                    About
                </Text>

                <View style={styles.sectionContent}>
                    <List.Item
                        title="Version"
                        description="1.0.0"
                        left={props => <List.Icon {...props} icon="information" color="#22c55e" />}
                    />

                    <List.Item
                        title="Privacy Policy"
                        left={props => <List.Icon {...props} icon="shield-check" color="#22c55e" />}
                        right={props => <List.Icon {...props} icon="chevron-right" />}
                    />

                    <List.Item
                        title="Terms of Service"
                        left={props => <List.Icon {...props} icon="file-document" color="#22c55e" />}
                        right={props => <List.Icon {...props} icon="chevron-right" />}
                    />
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9fafb',
    },
    header: {
        backgroundColor: '#22c55e',
        padding: 32,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#ffffff',
        marginTop: 16,
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#dcfce7',
        marginTop: 4,
    },
    badge: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 9999,
        marginTop: 16,
    },
    badgeText: {
        color: '#ffffff',
        fontWeight: '600',
    },
    section: {
        marginTop: 24,
    },
    lastSection: {
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#111827',
        paddingHorizontal: 16,
        marginBottom: 8,
    },
    sectionContent: {
        backgroundColor: '#ffffff',
    },
    avatar: {
        backgroundColor: '#16a34a',
    },
});
