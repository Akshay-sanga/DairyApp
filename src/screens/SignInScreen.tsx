import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { authStyle } from '../../styls/authStyle';
import CustomStatusBar from '../../components/CustomStatusBar';
import ComponyNameBadg from '../../components/ComponyNameBadg';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '../../constant/constant';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { navigate, replace } from '../../utils/NavigationUtils';
import useAuthStore from '../../zustand/authStore';
const SignInScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const isButtonDisabled = email.length < 3 || password.length < 6 || isLoading;
  const login = useAuthStore(state => state.login);
  // const handleSendOTP = async () => {
  //   if (isButtonDisabled) return;

  //   setIsLoading(true);
  //   Keyboard.dismiss(); // Dismiss keyboard first

  //   // Simulate API call delay
  //   setTimeout(() => {
  //     setIsLoading(false);
  //     navigate('OtpScreen', { mobile: mobileNumber });
  //   }, 1500);
  // };

  const handleSignIn = async () => {
    if (isButtonDisabled) return;

    setIsLoading(true);
    Keyboard.dismiss();

    try {
      const result = await login({
        username_or_email: email,
        password,
      });

      if (result?.success) {
        console.log('Login successful:', result);
        replace('NoAuthStack');
      } else {
        console.log('Login failed');
        // Handle login failure
      }
    } catch (error) {
      console.log('error', error);
      // Handle error here
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={[colors.bg, colors.white, '#eee']}
      style={authStyle.container}
      locations={[0, 0.5, 1]}
    >
      <SafeAreaView style={authStyle.safeArea}>
        <KeyboardAvoidingView
          style={authStyle.keyboardAvoidingView}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ScrollView
              style={authStyle.scrollView}
              contentContainerStyle={authStyle.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              <CustomStatusBar barStyle="dark-content" />
              <View style={authStyle.signInContainer}>
                <ComponyNameBadg />
                <View style={authStyle.signInTextContainer}>
                  <Text style={authStyle.signInText}>Hi, Welcome Back</Text>
                  <Text style={authStyle.signInTextDescription}>
                    Enter your mobile number to login to your account, You will
                    receive an OTP on that number.
                  </Text>
                  {/* <CustomInput
                    label="Mobile Number"
                    placeholder="Enter your mobile number"
                    value={mobileNumber}
                    onChangeText={setMobileNumber}
                    iconName="call-outline"
                    iconType="Ionicons"
                    keyboardType="phone-pad"
                    maxLength={10}
                    error={
                      mobileNumber.length > 0 && mobileNumber.length < 10
                        ? 'Please enter a valid mobile number'
                        : undefined
                    }
                  /> */}
                  <CustomInput
                    label="Email"
                    placeholder="Enter your email"
                    value={email}
                    onChangeText={setEmail}
                    iconName="mail-outline"
                    iconType="Ionicons"
                    keyboardType="email-address"
                    maxLength={50}
                    error={
                      email.length > 0 && !email.includes('@')
                        ? 'Please enter a valid email'
                        : undefined
                    }
                  />
                  <CustomInput
                    label="Password "
                    placeholder="Enter your password"
                    value={password}
                    onChangeText={setPassword}
                    iconName="lock-closed-outline"
                    iconType="Ionicons"
                    keyboardType="default"
                    secureTextEntry={true}
                    showPasswordToggle={true}
                    maxLength={50}
                    error={
                      password.length > 0 && password.length < 6
                        ? 'Please enter a valid password'
                        : undefined
                    }
                  />
                  <CustomButton
                    title="Sign in"
                    onPress={() => {
                      console.log('email', email);
                      console.log('password', password);
                      handleSignIn();
                    }}
                    disabled={isButtonDisabled}
                    loading={isLoading}
                  />
                </View>
              </View>
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({});
