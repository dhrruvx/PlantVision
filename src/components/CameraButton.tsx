import React from 'react';
import { TouchableOpacity, StyleSheet, Animated, TouchableWithoutFeedback } from 'react-native';
import { FAB } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface CameraButtonProps {
    onPress: () => void;
    loading?: boolean;
}

export const CameraButton: React.FC<CameraButtonProps> = ({ onPress, loading = false }) => {
    const scaleValue = React.useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
        Animated.spring(scaleValue, {
            toValue: 0.9,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleValue, {
            toValue: 1,
            friction: 3,
            tension: 40,
            useNativeDriver: true,
        }).start();
    };

    return (
        <TouchableWithoutFeedback onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut}>
            <Animated.View
                style={[
                    styles.container,
                    {
                        transform: [{ scale: scaleValue }],
                    },
                ]}
            >
                <FAB
                    icon={() => <Icon name="camera" size={28} color="#fff" />}
                    loading={loading}
                    style={styles.fab}
                    color="#fff"
                />
            </Animated.View>
        </TouchableWithoutFeedback>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 20,
        alignSelf: 'center',
        zIndex: 100,
    },
    fab: {
        backgroundColor: '#22c55e',
        width: 70,
        height: 70,
        borderRadius: 35,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
});
