import React, { useEffect, useRef } from 'react';
import { View, Image, Text, StyleSheet, Animated, Dimensions, ImageBackground } from 'react-native';
import { getData } from '../../utils/storage';
import { CommonActions } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { screenHeight, screenWidth } from '../../utils/context';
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
        // <LinearGradient
        //     colors={['#22c1c3', '#33aabfff', '#000000ff']}
        //     style={styles.container}
        // >
        <>
            {/* <View style={styles.container} > */}

            <ImageBackground
                source={require('../../image/Calf.jpeg')}
                style={styles.ImgBg}
                resizeMode="cover"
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
                    <Text style={styles.title}>हमारी डेयरी में आपका स्वागत है</Text>
                </View>

            </ImageBackground>
            {/* </View> */}
            {/* </LinearGradient > */}
        </>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    innerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    ImgBg: {
        flex: 1,
    },
    // image: {
    //     flex: 1,
    //     width: '100%',
    //     height: '100%',
    // },

    circle: {
        position: 'absolute',
        top: height / 2 - width * 0.35,
        left: width / 2 - width * 0.35,
        width: width * 0.7,
        height: width * 0.7,
        borderRadius: width * 0.35,
        backgroundColor: 'rgba(114, 193, 233, 0.35)',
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
        color: '#000000',   // or '#1A1A1A'
        letterSpacing: 1,
        zIndex: 1,
        position: 'absolute',
        bottom: 50
    },
});

export default SplashScreen;
