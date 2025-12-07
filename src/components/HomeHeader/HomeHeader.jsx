

import { Image, StatusBar, StyleSheet, Text, TouchableOpacity, View, Alert } from 'react-native';
import React, { useEffect, useState } from 'react';
import { screenHeight, screenWidth } from '../../utils/context';
import AntDesign from '@react-native-vector-icons/ant-design';
import Ionicons from '@react-native-vector-icons/ionicons';
import { RFValue } from 'react-native-responsive-fontsize';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getData, removeData } from '../../utils/storage';
import { useNavigation } from '@react-navigation/native';
import { CommonActions } from '@react-navigation/native';
import { useStatusBar } from '../../hooks/useStatusBar';

export default function HomeHeader() {
    const [userData, setUserData] = useState(null);
    const [token, setToken] = useState(null);
    const navigation = useNavigation();

    useStatusBar('light-content', true, 'transparent');

    const getUserdata = () => {
        try {
            const user = getData('user');
            const userToken = getData('token');

            console.log("🔍 Raw User Data from storage:", user);
            console.log("🔍 User type:", typeof user);
            console.log("🔍 Token from storage:", userToken);
            // ✅ Check if user is a string and parse it
            let parsedUser = user;
            if (typeof user === 'string') {
                try {
                    parsedUser = JSON.parse(user);
                    console.log("✅ Parsed user:", parsedUser);
                } catch (e) {
                    console.log("❌ Failed to parse user:", e);
                }
            }
            setUserData(parsedUser);
            setToken(userToken);
            console.log("User Data from storage:", user);
            console.log("Token from storage:", userToken);
        } catch (error) {
            console.log("Error in getting user data:", error);
        }
    };

    useEffect(() => {
        getUserdata();
    }, []);



    const handlePress = () => {
        if (userData && token) {
            console.log('User already logged in:', userData);
            Alert.alert('Profile', `Welcome, ${userData.name}!`);
        } else {
            // ✅ Navigate to parent stack first, then child screen
            navigation.dispatch(
                CommonActions.reset({
                    index: 0,
                    routes: [
                        {
                            name: 'NonAuthNavigation',
                            state: {
                                routes: [{ name: 'LoginRegisterScreen' }]
                            }
                        }
                    ],
                })
            );
        }
    };



    const handleClearToken = async () => {  // ✅ Make it async
        try {
            removeData('token');  // ✅ Add await
            removeData('user');  // ✅ Add await
            setToken(null);
            setUserData(null);

            console.log("Token and user data cleared");
            Alert.alert('Success', 'Logged out successfully');

            // ✅ Use CommonActions.reset
            navigation.dispatch(
                CommonActions.reset({
                    index: 0,
                    routes: [
                        {
                            name: 'NonAuthNavigation',
                            state: {
                                routes: [{ name: 'GuestHomeScreen' }]
                            }
                        }
                    ],
                })
            );
        } catch (error) {
            console.log("Error clearing data:", error);
        }
    };

    // Open Drawer
    const openDrawer = () => {
        try {
            if (navigation.openDrawer) {
                navigation.openDrawer();
            } else {
                // Alternative: Use DrawerActions
                navigation.dispatch(DrawerActions.openDrawer());
            }
        } catch (error) {
            console.log('Drawer not available:', error);
        }
    };
    return (
        <>
            <StatusBar
                translucent={true}
                backgroundColor='transparent'
                barStyle={'light-content'}
            />
            <SafeAreaView edges={['top']} style={{ backgroundColor: '#111C43' }}>
                <View style={styles.homeHeader}>
                    <View style={styles.homeHeaderItems}>

                        {/* Left Side */}
                        <View style={styles.HeaderItemsLeft}>

                            {/* Menu Button */}
                            <TouchableOpacity onPress={openDrawer} >

                                <AntDesign name="menu-unfold" size={24} color="white" />
                            </TouchableOpacity>
                            <View style={{ width: screenWidth * 8, height: screenHeight * 3.5 }}>
                                <Image
                                    style={{ width: '100%', height: '100%' }}
                                    source={require('../../image/Logo/DairyLogoWithBG.png')}
                                    resizeMode="contain"
                                />
                            </View>
                        </View>

                        {/* Right Side */}
                        <View style={styles.HeaderItemsRight}>
                            <Ionicons name="search" size={24} color="white" />

                            {/* Login/Register Button */}
                            <View style={{ width: screenWidth * 25, height: screenHeight * 4.5 }}>
                                <TouchableOpacity
                                    style={styles.loginButton}
                                    onPress={handlePress}
                                    activeOpacity={0.7}
                                >
                                    <Text style={styles.loginButtonText}>
                                        {userData ? `Hi, ${userData.name}` : 'Login/Register'}
                                    </Text>
                                </TouchableOpacity>
                            </View>

                            {/* Clear Token Button (Only show if logged in) */}
                            {(userData && token) && (
                                <TouchableOpacity
                                    onPress={handleClearToken}
                                    style={styles.clearButton}
                                >
                                    <Ionicons name="log-out-outline" size={20} color="white" />
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                </View>
            </SafeAreaView>
        </>
    );
}

const styles = StyleSheet.create({
    homeHeader: {
        width: '100%',
        height: 'auto',
        padding: screenWidth * 4.5,
        backgroundColor: '#111C43',
    },
    homeHeaderItems: {
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    HeaderItemsLeft: {
        flexDirection: 'row',
        gap: screenWidth * 3,
        alignItems: 'center',
    },
    HeaderItemsRight: {
        flexDirection: 'row',
        gap: screenWidth * 3,
        alignItems: 'center',
    },
    loginButton: {
        backgroundColor: 'white',
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,
        paddingHorizontal: 10,
    },
    loginButtonText: {
        color: 'black',
        fontWeight: '700',
        fontSize: RFValue(10),
        textAlign: 'center',
    },
    clearButton: {
        backgroundColor: '#ff4444',
        padding: 8,
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
