import React, { useEffect } from 'react';
import { View, Text, Image, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withRepeat,
    withSequence,
    Easing,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const SplashScreen2 = () => {
    const navigation = useNavigation();   // <-- move here

    const scale = useSharedValue(0);
    const rotation = useSharedValue(0);
    const fade = useSharedValue(0);
    const logoBounce = useSharedValue(1);

    useEffect(() => {
        scale.value = withTiming(1, { duration: 800, easing: Easing.out(Easing.quad) });
        rotation.value = withRepeat(withTiming(360, { duration: 1200 }), 1, false);
        fade.value = withTiming(1, { duration: 600 });

        const bounceTimeout = setTimeout(() => {
            logoBounce.value = withSequence(
                withTiming(1.1, { duration: 200 }),
                withTiming(0.95, { duration: 200 }),
                withTiming(1, { duration: 300 })
            );
        }, 800);

        const navTimeout = setTimeout(() => {
            navigation.replace('Home');
        }, 3000);

        return () => {
            clearTimeout(bounceTimeout);
            clearTimeout(navTimeout);
        };
    }, [navigation]);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: fade.value,
        transform: [{ scale: scale.value }, { rotateZ: `${rotation.value}deg` }],
    }));

    const logoStyle = useAnimatedStyle(() => ({
        transform: [{ scale: logoBounce.value }],
    }));

    return (
        <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
        >
            <Animated.View style={[animatedStyle, { alignItems: 'center' }]}>
                <Animated.View style={[logoStyle, { marginBottom: 40 }]}>
                    <Image
                        source={{
                            uri: 'https://img.freepik.com/free-vector/gradient-school-logo-design-template_23-2149664341.jpg?t=st=1765430806~exp=1765434406~hmac=7ebd2f0c269432a823885e2850d137faf30ff914164900a9ea8ea411a155c7a7&w=2000',
                        }}
                        style={{ width: 120, height: 120, borderRadius: 20 }}
                        resizeMode="contain"
                    />
                </Animated.View>

                <Text
                    style={{
                        fontSize: 32,
                        fontWeight: '800',
                        color: '#fff',
                        letterSpacing: 2,
                        textAlign: 'center',
                        marginBottom: 8,
                    }}
                >
                    SchoolHub
                </Text>

                <Text
                    style={{
                        fontSize: 16,
                        color: 'rgba(255,255,255,0.9)',
                        fontWeight: '600',
                    }}
                >
                    Learning Made Simple
                </Text>
            </Animated.View>
        </LinearGradient>
    );
};

export default SplashScreen2;
