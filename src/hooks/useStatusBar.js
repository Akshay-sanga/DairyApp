import { useCallback } from 'react';
import { StatusBar } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

/**
 * Custom hook to change StatusBar style when screen is focused
 * @param {string} style - 'light-content' | 'dark-content' | 'default'
 * @param {boolean} animated - Whether to animate the transition (default: true)
 * @param {string} backgroundColor - Background color for Android (optional)
 */
export const useStatusBar = (style = 'light-content', animated = true, backgroundColor = 'transparent') => {
    useFocusEffect(
        useCallback(() => {
            StatusBar.setBarStyle(style, animated);
            StatusBar.setBackgroundColor(backgroundColor, animated);

            // Cleanup when screen is unfocused
            return () => {
                // Optional: Reset to default style
            };
        }, [style, animated, backgroundColor])
    );
};
