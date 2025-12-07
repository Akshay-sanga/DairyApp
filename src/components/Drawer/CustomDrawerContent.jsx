import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import { CommonActions } from '@react-navigation/native';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import Ionicons from '@react-native-vector-icons/ionicons';

import { RFValue } from 'react-native-responsive-fontsize';
import { screenHeight, screenWidth } from '../../utils/context';
import { getData, removeData } from '../../utils/storage';
import AntDesign from '@react-native-vector-icons/ant-design';
import useCashEntryStore from '../../Zustand/stores/cashEntryStore';
const CustomDrawerContent = (props) => {
    const [userData, setUserData] = useState(null);
    const { cashEntries, loading, error, fetchCashEntries } = useCashEntryStore();
    const walletAmount = Number(cashEntries[0]?.customer?.wallet);

    useEffect(() => {
        loadUser();
    }, []);
    useEffect(() => {
        fetchCashEntries();
    }, []);

    console.log('Wallet Load', cashEntries)
    const loadUser = () => {
        const user = getData('user');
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
    }
    const handleLogout = async () => {
        removeData('token');
        removeData('user');

        props.navigation.dispatch(
            CommonActions.reset({
                index: 0,
                routes: [{ name: 'Splash' }],
            })
        );
    };

    return (
        <DrawerContentScrollView {...props} style={StyleSheet.container}>
            {/* {User Profile Section} */}
            <View style={StyleSheet.profileSection}>
                <Image
                    source={require('../../image/Logo/DairyLogoWithBG.png')}
                    style={styles.logo}
                />
                <Text style={styles.dairyName}>Saras Dairy</Text>

            </View>

            {/* Drawer Items */}
            {/* <DrawerItemList style={styles.drawerItems} {...props} /> */}
            <View style={{ flex: 1 }}>
                <DrawerItemList {...props} />
            </View>


            <View style={styles.BottomprofileSection}>
                <View style={styles.profileSection2}>

                    <AntDesign name="user" size={26} color="#fff" style={{ borderColor: '#fff', borderWidth: 1, borderRadius: 50, justifyContent: 'center', padding: screenWidth * 1 }} />
                    <View style={styles.profileName}>

                        <Text style={styles.userName}>
                            {userData ? userData.name : 'Guest User'}
                        </Text>
                        <Text style={styles.userEmail}>
                            {userData ? userData.email : 'guest@example.com'}
                        </Text>
                    </View>

                </View>
                <View
                    style={[
                        styles.logoutButton,
                        {
                            backgroundColor:
                                typeof walletAmount === 'number' && walletAmount < 0 ? 'red' : 'green'
                        }
                    ]}
                >
                    <Text style={styles.logoutText2}>
                        Wallet : {walletAmount !== undefined ? walletAmount : 'N/A'}
                    </Text>
                </View>
                <View style={styles.logoutButton}>
                    <TouchableOpacity onPress={handleLogout} style={styles.logoutButton2}>
                        <Text style={styles.logoutText}>Log Out</Text>
                        <Ionicons name="log-out-outline" size={24} color="black" />
                    </TouchableOpacity>
                </View>
            </View>
        </DrawerContentScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        position: 'relative',
    },
    profileSection: {
        padding: screenWidth * 2,
        borderBottomWidth: 1,
        borderBottomColor: '#444',
        alignItems: 'center',
        marginBottom: screenWidth * 2,
    },
    profileSection2: {
        flexDirection: 'row',
        alignItems: 'center',
        // padding: screenWidth * 2
    },
    profileName: {
        marginLeft: screenWidth * 3,
        flex: 1,
        justifyContent: 'center',
    },
    logo: {
        width: screenWidth * 20,
        height: screenWidth * 20,
        resizeMode: 'contain',
        marginBottom: screenHeight * 1,
        alignSelf: 'center',
    },
    dairyName: {
        marginBottom: screenHeight * 2,
        fontSize: RFValue(10),
        fontWeight: 'bold',
        color: '#fff',
        textTransform: 'capitalize',
        alignSelf: 'center',
        borderBottomColor: '#fff',
        borderBottomWidth: 1
    },
    drawerItems: {
        marginTop: screenHeight * 20,
    },
    userName: {
        fontSize: RFValue(12),
        fontWeight: 'bold',
        color: '#fff',
        // marginTop: screenHeight * 2,
        textTransform: 'capitalize',
    },
    userEmail: {
        fontSize: RFValue(6),
        color: '#ccc',
        marginTop: screenHeight * 0.5,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'center',
        justifyContent: 'center',
        width: '100%',
        marginTop: screenHeight * 2,
        // padding: screenWidth * 3,
        backgroundColor: '#bbb9b9ff',
        borderRadius: screenWidth * 2,
    },
    logoutButton2: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: screenWidth * 2,
        padding: screenWidth * 2,
    },
    logoutText: {
        color: 'black',
        fontSize: RFValue(12),
        fontWeight: '600',
        marginLeft: 10,
    },
    logoutText2: {
        color: 'white',
        fontSize: RFValue(12),
        fontWeight: '600',
        marginLeft: 10,
        paddingVertical: screenWidth * 2
    },
    BottomprofileSection: {
        padding: screenWidth * 4,
        borderBottomWidth: 1,
        borderBottomColor: '#444',
        // alignItems: 'center',
        // justifyContent: 'center',
        alignSelf: 'center',
        borderRadius: screenWidth * 2,
        // marginBottom: screenWidth * 2,
        position: 'fixed',
        bottom: screenHeight * -35,
        width: '100%',
        backgroundColor: 'black',
    }



})

export default CustomDrawerContent