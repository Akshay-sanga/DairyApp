import React, { useEffect, useRef } from 'react';
import { View, Image, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { getData } from '../../utils/storage';
import { CommonActions } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
const { width, height } = Dimensions.get('window');

const SplashScreen = ({ navigation }) => {
    const scaleAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 1800,
            useNativeDriver: true,
        }).start(() => checkAuthentication()); // Proceed after animation
    }, []);

    const checkAuthentication = async () => {
        const token = await getData('token');
        const user = await getData('user');
        setTimeout(() => {
            if (token && user) {
                navigation.dispatch(
                    CommonActions.reset({ index: 0, routes: [{ name: 'AuthNavigation' }] })
                );
            } else {
                navigation.dispatch(
                    CommonActions.reset({
                        index: 0,
                        routes: [{ name: 'NonAuthNavigation', state: { routes: [{ name: 'GuestHomeScreen' }] } }],
                    })
                );
            }
        }, 600); // Short delay after animation
    };

    return (
        <LinearGradient
            colors={['#22c1c3', '#33aabfff', '#000000ff']}
            style={styles.container}
        >
            <View style={styles.innerContainer}>
                <Animated.View
                    style={{
                        ...styles.circle,
                        transform: [{
                            scale: scaleAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [0.2, 1.3]
                            })
                        }]
                    }}
                />
                <Image
                    source={require('../../image/Logo/DairyLogoWithBG.png')}
                    style={styles.logo}
                    resizeMode="contain"
                />
                <Text style={styles.title}>Welcome to the Apni Dairy</Text>
            </View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    innerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    circle: {
        position: 'absolute',
        top: height / 2 - width * 0.35,
        left: width / 2 - width * 0.35,
        width: width * 0.7,
        height: width * 0.7,
        borderRadius: width * 0.35,
        backgroundColor: 'rgba(255,255,255,0.13)',
        zIndex: 0,
    },
    logo: {
        width: width * 0.35,
        height: width * 0.35,
        borderRadius: width * 0.175,
        zIndex: 1,
        marginBottom: 12,
    },
    title: {
        marginTop: 8,
        fontSize: 22,
        fontWeight: 'bold',
        color: '#fff',
        letterSpacing: 1,
        zIndex: 1,
    },
});

export default SplashScreen;
