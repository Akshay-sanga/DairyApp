import { StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View, ScrollView, Alert, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { CommonActions, useNavigation } from '@react-navigation/native';
import { screenHeight, screenWidth } from '../../utils/context';
import { RFValue } from 'react-native-responsive-fontsize';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomDropdown from '../../components/CustomDropdown/CustomDropdown';
import { saveData } from '../../utils/storage';

import adminStore from '../../Zustand/stores/adminStore';
import { BlurView } from '@react-native-community/blur';

export default function RegisterScreen() {
    const navigation = useNavigation();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [mobile, setMobile] = useState('');
    const [accountNo, setAccountNo] = useState('');

    const {
        adminList,
        selectedAdminId,
        loading: adminLoading,
        error: adminError,
        fetchAdmins,
        setSelectedAdmin,
        registerUser,
    } = adminStore();

    useEffect(() => {
        console.log('Component mounted, fetching admins...');
        fetchAdmins();
    }, []);

    useEffect(() => {
        console.log('Admin List Updated:', adminList);
    }, [adminList]);

    const handleAdminSelect = (item) => {
        setSelectedAdmin(item.value);
        console.log('Selected Admin:', item);
    };

    const handleSubmit = async () => {
        if (!name || !email || !password || !mobile || !accountNo || !selectedAdminId) {
            Alert.alert('Error', 'All fields are required');
            return;
        }

        const userData = {
            name,
            email,
            password,
            mobile,
            accountNo,
            selectedAdminId
        };

        try {
            const response = await registerUser(userData);
            console.log('Registration response:', response);

            if (response.status) {
                // Save token and user
                saveData('token', response.data.token);
                saveData('user', response.data.user);

                console.log('✅ Token saved, navigating to Splash');

                // Navigate to Splash - it will auto-redirect to AuthNavigation
                navigation.dispatch(
                    CommonActions.reset({
                        index: 0,
                        routes: [{ name: 'Splash' }],
                    })
                );
            } else {
                Alert.alert('Error', response.message || 'Registration failed');
            }
        } catch (error) {
            console.error('Error registering user:', error);
            Alert.alert('Error', 'Failed to register user. Please try again.');
        }
    };
    return (
        <SafeAreaView style={styles.container} edges={['bottom', 'right', 'left']}>
            <StatusBar
                translucent
                backgroundColor={'transparent'}
                barStyle={'light-content'}
            />

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <Image
                    style={styles.bgImg}
                    source={require('../../image/LoginBg/appBg6.jpg')} />
                <BlurView
                    style={styles.card}
                    blurType="light"
                    blurAmount={30}
                    reducedTransparencyFallbackColor="white"
                />


                {/* <View style={styles.content}>
                    <Text style={styles.contentText}>Welcome to our Dairy</Text>
                    <Text style={styles.contentText2}>
                        Experience the pure taste of locally sourced, farm-fresh milk delivered daily to your home
                    </Text>
                </View> */}

                {/* Form Start */}
                <View style={styles.form}>

                    <Text style={styles.signInText}>
                        Sign Up
                    </Text>

                    <View style={styles.inputBoxContainer}>
                        {/* <AntDesign style={styles.mailIcon} name='mail' size={15} /> */}
                        <CustomDropdown
                            data={adminList || []}
                            placeholder="Choose your Dairy Admin..."
                            onSelect={handleAdminSelect}
                            value={selectedAdminId}
                            style={styles.inputBox}
                            placeholderTextColor="#999"
                        />

                        <TextInput
                            style={styles.inputBox}
                            onChangeText={setName}
                            placeholder="Enter your Name"
                            placeholderTextColor="#999"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                            value={name} />


                        <TextInput
                            style={styles.inputBox}
                            onChangeText={setEmail}
                            placeholder="✉️ Enter your email"
                            placeholderTextColor="#999"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                            value={email} />

                        <TextInput
                            style={styles.inputBox}
                            onChangeText={setPassword}
                            value={password}
                            placeholder="🔒 Enter your password"
                            placeholderTextColor="#999"
                            secureTextEntry
                            autoCapitalize="none"
                        />


                        <TextInput
                            style={styles.inputBox}
                            onChangeText={setMobile}
                            value={mobile}
                            placeholder=" Enter your Mobile No."
                            placeholderTextColor="#999"
                            maxLength={10}
                            autoCapitalize="none"
                        />

                        <TextInput
                            style={styles.inputBox}
                            onChangeText={setAccountNo}
                            value={accountNo}
                            placeholder=" Enter your Account No."
                            placeholderTextColor="#999"
                            autoCapitalize="none"
                        />
                        {/* <Text style={styles.forgetBtn}>
                                                Forget Password
                                            </Text> */}
                    </View>

                    <TouchableOpacity
                        onPress={handleSubmit}
                        disabled={adminLoading}
                        activeOpacity={0.8} style={styles.loginBtn}  >
                        <Text style={styles.loginBtnText}>{adminLoading ? 'REGISTERING...' : 'REGISTER NOW'}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.registerBtn} onPress={() => navigation.navigate('LoginScreen')} >
                        <Text style={{ color: 'white' }}>
                            Login Now
                        </Text>
                    </TouchableOpacity>

                    {adminError && (
                        <Text style={styles.errorText}>{adminError}</Text>
                    )}
                </View>


                {/* form start */}
                {/* <View style={styles.formBG}>
                    <View style={styles.form}>
                        <View style={styles.signUpBox}>
                            <Text style={styles.signUpTitle}>Sign Up</Text>
                            <View style={styles.decorativeBox} />
                        </View>

                        <View style={styles.inputBoxContainer}>
                            <Text style={styles.label}>Select Admin</Text>
                            <CustomDropdown
                                data={adminList || []}
                                placeholder="Choose your admin..."
                                onSelect={handleAdminSelect}
                                value={selectedAdminId}
                            />

                            <Text style={styles.label}>Name</Text>
                            <TextInput
                                style={styles.inputBox}
                                onChangeText={setName}
                                value={name}
                                placeholder="Enter your name"
                            />

                            <Text style={styles.label}>Email</Text>
                            <TextInput
                                style={styles.inputBox}
                                onChangeText={setEmail}
                                value={email}
                                placeholder="Enter your email"
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />

                            <Text style={styles.label}>Password</Text>
                            <TextInput
                                style={styles.inputBox}
                                onChangeText={setPassword}
                                value={password}
                                placeholder="Enter your password"
                                secureTextEntry
                                autoCapitalize="none"
                            />

                            <Text style={styles.label}>Mobile No.</Text>
                            <TextInput
                                style={styles.inputBox}
                                onChangeText={setMobile}
                                value={mobile}
                                placeholder="Enter your mobile number"
                                keyboardType="phone-pad"
                                maxLength={10}
                            />

                            <Text style={styles.label}>Account No.</Text>
                            <TextInput
                                style={styles.inputBox}
                                onChangeText={setAccountNo}
                                value={accountNo}
                                placeholder="Enter your account number"
                                keyboardType="numeric"
                            />
                        </View>

                        <TouchableOpacity
                            activeOpacity={0.8}
                            style={styles.loginBtn}
                            onPress={handleSubmit}
                            disabled={adminLoading}
                        >
                            <Text style={styles.loginBtnText}>
                                {adminLoading ? 'REGISTERING...' : 'REGISTER NOW'}
                            </Text>
                        </TouchableOpacity>

                        {adminError && (
                            <Text style={styles.errorText}>{adminError}</Text>
                        )}
                    </View>
                </View> */}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center'
        // backgroundColor: '#111C43',
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 20,
        justifyContent: 'center'
    },
    // content: {
    //     width: screenWidth * 85,
    //     gap: screenHeight * 1,
    //     justifyContent: 'center',
    //     alignItems: 'center',
    //     marginTop: screenHeight * 10,
    //     alignSelf: 'center',
    // },
    // contentText: {
    //     fontSize: RFValue(23),
    //     fontWeight: '700',
    //     color: '#FFFFFF',
    //     textAlign: 'center',
    //     letterSpacing: 1.2,
    // },
    // contentText2: {
    //     fontSize: RFValue(14),
    //     fontWeight: '700',
    //     color: '#FFFFFF',
    //     textAlign: 'center',
    // },
    // formBG: {
    //     width: '100%',
    //     minHeight: screenHeight * 70,
    //     backgroundColor: 'white',
    //     borderTopRightRadius: 50,
    //     borderTopLeftRadius: 50,
    //     marginTop: screenHeight * 5,
    //     paddingBottom: 30,
    // },
    // form: {
    //     width: '100%',
    //     paddingTop: 20,
    // },
    // signUpBox: {
    //     position: 'relative',
    // },
    // signUpTitle: {
    //     fontSize: RFValue(19),
    //     fontWeight: '500',
    //     marginLeft: '5%',
    //     marginBottom: screenHeight * 1,
    // },
    // decorativeBox: {
    //     width: screenWidth * 15,
    //     height: screenHeight * 0.3,
    //     backgroundColor: '#111C43',
    //     position: 'absolute',
    //     top: screenHeight * 4,
    //     left: '10%',
    // },
    // inputBoxContainer: {
    //     width: screenWidth * 90,
    //     alignSelf: 'center',
    //     paddingTop: screenHeight * 0.5,
    // },
    // label: {
    //     fontSize: RFValue(12),
    //     marginTop: screenHeight * 1,
    //     marginBottom: screenHeight * 0.2,
    // },
    // inputBox: {
    //     fontSize: RFValue(9),
    //     width: '100%',
    //     paddingVertical: screenHeight * 1,
    //     marginBottom: screenHeight * 1,
    //     borderBottomColor: '#111C43',
    //     borderBottomWidth: 1,
    // },
    // loginBtn: {
    //     width: '90%',
    //     height: screenHeight * 6,
    //     justifyContent: 'center',
    //     alignItems: 'center',
    //     alignSelf: 'center',
    //     borderRadius: 5,
    //     borderWidth: 0.8,
    //     borderColor: '#FFFFFF',
    //     shadowColor: '#000',
    //     shadowOffset: {
    //         width: 0,
    //         height: 4,
    //     },
    //     shadowOpacity: 0.15,
    //     shadowRadius: 6,
    //     elevation: 4,
    //     backgroundColor: '#111C43',
    //     marginTop: screenHeight * 2,
    // },
    // loginBtnText: {
    //     color: 'white',
    //     fontSize: 16,
    //     fontWeight: '600',
    //     letterSpacing: 1.5,
    // },

    text: {
        position: 'absolute',
        alignSelf: 'center',
        color: 'black',
        zIndex: 4,
        fontSize: RFValue(18)
    },
    bgImg: {
        flex: 1,
        width: '100 %',
        height: '100 %'
    },
    card: {
        width: screenWidth * 90,
        height: screenHeight * 75,
        position: 'absolute',
        alignSelf: 'center',
        borderRadius: RFValue(10),
        alignSelf: 'center',

    },
    signInText: {
        fontSize: RFValue(13),
        position: 'absolute',
        top: '40',
        fontWeight: '500',
        fontSize: RFValue(25),
        fontFamily: 'Poppins-Medium'
    },
    forgetBtn: {
        fontSize: RFValue(10),
        color: '#000',
        alignSelf: 'flex-end',
        fontFamily: 'Poppins-Light',
        right: RFValue(10)

    },
    form: {
        paddingHorizontal: screenWidth * 5,
        width: screenWidth * 90,
        height: screenHeight * 75,
        // borderColor: '#dedbdd77',
        borderColor: '#b19daa77',
        borderWidth: 1,
        borderRadius: RFValue(10),
        justifyContent: 'center',
        alignSelf: 'center',
        alignItems: 'center',
        position: 'absolute',
        // bottom: '0',
    },
    inputBoxContainer: {
        paddingHorizontal: screenWidth * 5,
        width: screenWidth * 90,
        position: 'absolute',
        height: screenHeight * 55,
        alignItems: 'flex-start',
        position: 'relative'
    },

    inputBox: {
        fontSize: RFValue(10),
        width: '100%',
        height: screenHeight * 6,
        marginBottom: screenHeight * 2,
        borderRadius: RFValue(30),
        backgroundColor: '#e9e2dc83',
        paddingLeft: RFValue(15),
        fontFamily: 'Poppins-Italic',
        color: '#000'
    },
    loginBtn: {
        width: '90%',  // Adjust width as needed (70% of screen)
        height: screenHeight * 6,  // Adjust height
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        bottom: 90, // Position from bottom
        alignSelf: 'center',
        borderRadius: 5,  // Rounded corners to match the screenshot
        borderWidth: 0.8,
        // borderColor: '#FFFFFF',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 4,
        backgroundColor: '#000'
    },

    loginBtnText: {
        fontFamily: 'Poppins-Medium',
        color: 'white',
        fontSize: 16,
        fontWeight: '600',  // Semi-bold to match screenshot
        letterSpacing: 1.5,  // Spacing between letters
    },
    registerBtn: {
        position: 'absolute',
        bottom: 55,
        fontWeight: 500,
        color: 'white',
        borderBottomColor: 'white',
        borderBottomWidth: 1
    },
    errorText: {
        color: 'red',
        fontSize: RFValue(10),
        textAlign: 'center',
        marginTop: '0',
        position: 'absolute',
        backgroundColor: '#333',
        borderRadius: 10,
        top: 0,
        padding: 10,
    },
});
