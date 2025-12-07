import { Alert, Image, ImageBackground, KeyboardAvoidingView, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { screenHeight, screenWidth } from '../../utils/context'
import { RFValue } from 'react-native-responsive-fontsize'
import { CommonActions, useNavigation } from '@react-navigation/native'
import adminStore from '../../Zustand/stores/adminStore'
import { saveData } from '../../utils/storage'
import { BlurView } from '@react-native-community/blur'



export default function LoginScreen() {
    const navigation = useNavigation();
    const [email, onChangeEmail] = useState('');
    const [password, onChangePassword] = useState('');
    const { loginUser, loading } = adminStore();  // ✅ ADD loading state


    const handleSubmit = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'All fields are required');
            return;
        }
        const userData = {
            email,
            password
        };
        try {
            const response = await loginUser(userData);
            console.log('Login response:', response);
            if (response.status) {
                // Save token and user
                saveData('token', response.data.token);
                saveData('user', response.data.user);
                console.log('✅ Token and user saved successfully');


                navigation.dispatch(
                    CommonActions.reset({
                        index: 0,
                        routes: [{ name: 'Splash' }],
                    })
                );


            }
            else {
                Alert.alert('Error', response.message || 'Login failed');
            }
        } catch (error) {
            console.error('Error logging in:', error);
            Alert.alert('Error', 'Failed to login. Please try again.');
        }
    }


    return (
        <SafeAreaView style={styles.container} edges={['bottom', 'right', 'left']}>
            <StatusBar translucent
                backgroundColor={'transparent'}
                barStyle={'light-content'}
            />
            {/* <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            > */}
            <KeyboardAvoidingView
                style={styles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
            >

                {/* <View style={styles.content}>
                    <Text style={styles.contentText}>Welcome to our Dairy</Text>
                    <Text style={styles.contentText2}>Experience the pure taste of locally sourced, farm-fresh milk delivered daily to your home</Text>
                </View> */}

                <Image
                    style={styles.bgImg}
                    source={require('../../image/LoginBg/appBg6.jpg')} />
                {/* <View style={styles.formBG}>
                </View> */}
                <BlurView
                    style={styles.card}
                    blurType="light"
                    blurAmount={30}
                    reducedTransparencyFallbackColor="white"
                />
                {/* Form Start */}
                <View style={styles.form}>

                    <Text style={styles.signInText}>
                        Sign In
                    </Text>

                    <View style={styles.inputBoxContainer}>
                        {/* <AntDesign style={styles.mailIcon} name='mail' size={15} /> */}
                        <TextInput
                            style={styles.inputBox}
                            onChangeText={onChangeEmail}
                            placeholder="✉️ Enter your email"
                            placeholderTextColor="#999"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                            value={email} />

                        <TextInput
                            style={styles.inputBox}
                            onChangeText={onChangePassword}
                            value={password}
                            placeholder="🔒 Enter your password"
                            placeholderTextColor="#999"
                            secureTextEntry
                            autoCapitalize="none"
                        />
                        <Text style={styles.forgetBtn}>
                            Forget Password
                        </Text>
                    </View>

                    <TouchableOpacity activeOpacity={0.8} style={styles.loginBtn} onPress={handleSubmit} >
                        <Text style={styles.loginBtnText}>LOG IN NOW</Text>
                    </TouchableOpacity>
                </View>
                {/* Form Start */}
                {/* <View style={styles.form}>

                    <Text style={{ fontSize: RFValue(13), position: 'absolute', top: '40', left: '5%', fontWeight: '500', fontSize: RFValue(19), }}>Sign In</Text>
                    <View style={{ width: screenWidth * 15, height: screenHeight * 0.3, backgroundColor: '#111C43', position: 'absolute', top: screenHeight * 8, left: '8%' }}></View>
                    <View style={styles.inputBoxContainer}>
                        <Text style={{ fontSize: RFValue(13) }}>Email</Text>
                        <TextInput
                            style={styles.inputBox}
                            onChangeText={onChangeEmail}
                            placeholder="Enter your email"
                            placeholderTextColor="#999"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                            value={email} />
                        <Text style={{ fontSize: RFValue(13), }}>Password</Text>
                        <TextInput
                            style={styles.inputBox}
                            onChangeText={onChangePassword}
                            value={password}
                            placeholder="Enter your password"
                            placeholderTextColor="#999"
                            secureTextEntry
                            autoCapitalize="none"
                        />
                        <Text style={{ fontSize: RFValue(10), color: 'rgba(206, 42, 42, 1)', alignSelf: 'flex-end' }}>Forget Password</Text>
                    </View>

                    <TouchableOpacity activeOpacity={0.8} style={styles.loginBtn} onPress={handleSubmit} >
                        <Text style={styles.loginBtnText}>LOG IN NOW</Text>
                    </TouchableOpacity>
                </View> */}

                {/* <View style={{ position: 'absolute', top: screenHeight * 90, justifyContent: 'center', alignSelf: 'center' }}>
                    <Text style={{ fontSize: RFValue(10), color: '#333', fontWeight: '700' }}>Guest Login</Text>
                </View> */}
                { /*<View style={styles.guestLoginContainer}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Text style={styles.guestLoginText}>Guest Login</Text>
                    </TouchableOpacity>
                </View> */}
                {/* </ScrollView> */}
            </KeyboardAvoidingView>

        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        // backgroundColor: '#111C43',


    },
    keyboardAvoidingView: {
        // flexGrow: 1,
        // paddingBottom: 20,
        flex: 1,
        justifyContent: 'center'
    },
    // loginBtn: {
    //     width: '90%',  // Adjust width as needed (70% of screen)
    //     height: screenHeight * 6,  // Adjust height
    //     justifyContent: 'center',
    //     alignItems: 'center',
    //     position: 'absolute',
    //     top: screenHeight * 33, // Position from bottom
    //     alignSelf: 'center',
    //     borderRadius: 5,  // Rounded corners to match the screenshot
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
    //     backgroundColor: '#111C43'
    // },

    // loginBtnText: {
    //     color: 'white',
    //     fontSize: 16,
    //     fontWeight: '600',  // Semi-bold to match screenshot
    //     letterSpacing: 1.5,  // Spacing between letters
    // },
    // content: {
    //     width: screenWidth * 85,
    //     gap: screenHeight * 1,
    //     justifyContent: 'center',
    //     alignItems: 'center',
    //     position: 'absolute',
    //     top: screenHeight * 15,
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
    //     height: screenHeight * 50,
    //     justifyContent: 'center',
    //     alignSelf: 'center',
    //     alignItems: 'center',
    //     backgroundColor: 'white',
    //     borderTopRightRadius: 600,
    //     transform: [{ scaleX: 2 }], // Stretch horizontally
    //     // overflow: 'hidden',
    //     position: 'absolute',
    //     bottom: '0',
    // },
    // form: {
    //     width: '100%',
    //     height: screenHeight * 50,
    //     // justifyContent: 'center',
    //     // alignSelf: 'center',
    //     // alignItems: 'center',
    //     position: 'absolute',
    //     bottom: '0',
    // },
    // inputBoxContainer: {
    //     width: '100%',
    //     position: 'absolute',
    //     top: screenHeight * 10,
    //     left: '5%',
    //     width: screenWidth * 90,
    //     height: screenHeight * 25,
    //     alignItems: 'flex-start',
    // },
    // inputBox: {
    //     fontSize: RFValue(10),
    //     width: '100%',
    //     marginBottom: screenHeight * 2,
    //     borderBottomColor: '#111C43',
    //     borderBottomWidth: 1,
    // }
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
        height: screenHeight * 50,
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
        height: screenHeight * 50,
        borderColor: '#dedbdd77',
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
        height: screenHeight * 25,
        alignItems: 'flex-start',
        position: 'relative'
    },
    // mailIcon: {
    //     position: 'absolute',
    //     left: screenWidth * 10,
    //     borderRadius: RFValue(30),
    //     padding: RFValue(4),
    //     backgroundColor: 'white'
    // },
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
        top: screenHeight * 33, // Position from bottom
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
})