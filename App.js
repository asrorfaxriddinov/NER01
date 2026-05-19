import React, { useEffect, useRef, useState } from 'react';
import { StatusBar, View, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { colors } from './src/theme/theme';
import BottomTabNavigator      from './src/navigation/BottomTabNavigator';
import LoginScreen              from './src/screens/auth/LoginScreen';
import RegisterScreen           from './src/screens/auth/RegisterScreen';
import OTPScreen                from './src/screens/auth/Otpscreen'; // <--- Qo'shildi
import ForgotPasswordScreen     from './src/screens/auth/ForgotPasswordScreen'; // <--- Qo'shildi
import ResetPasswordScreen      from './src/screens/auth/ResetPasswordScreen'; // <--- Qo'shildi

import {
  setNavigateToLogin,
  startAutoRefresh,
  stopAutoRefresh,
  refreshOnAppStart
} from './src/services/apiClient';

const Root = createNativeStackNavigator();

export default function App() {
  const navigationRef = useRef(null);
  const [isReady, setIsReady] = useState(false);
  const [initRoute, setInitRoute] = useState('Login');

  // 1. Logout mantiqi
  useEffect(() => {
    setNavigateToLogin(() => {
      stopAutoRefresh();
      if (navigationRef.current?.isReady()) {
        navigationRef.current.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      }
    });
  }, []);

  // 2. Auth tekshiruvi
  useEffect(() => {
    const bootstrap = async () => {
      try {
        const access = await AsyncStorage.getItem('access_token');
        const refresh = await AsyncStorage.getItem('refresh_token');

        if (access && refresh) {
          await refreshOnAppStart();
          setInitRoute('Main');
        } else {
          setInitRoute('Login');
        }
      } catch {
        setInitRoute('Login');
      } finally {
        setIsReady(true);
      }
    };
    bootstrap();
  }, []);

  if (!isReady) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer
        ref={navigationRef}
        onStateChange={() => {
          const route = navigationRef.current?.getCurrentRoute()?.name;
          // Faqat Main ichiga kirganda refreshni boshlaymiz
          if (route === 'Main') startAutoRefresh();
          // Auth ekranlariga qaytganda to'xtatamiz
          else if (['Login', 'Register', 'OTP'].includes(route)) stopAutoRefresh();
        }}
      >
        <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
        
        <Root.Navigator initialRouteName={initRoute} screenOptions={{ headerShown: false }}>
          {/* Auth Ekranlari */}
          <Root.Screen name="Login" component={LoginScreen} />
          <Root.Screen name="Register" component={RegisterScreen} />
          <Root.Screen name="OTP" component={OTPScreen} />
          <Root.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
          <Root.Screen name="ResetPassword" component={ResetPasswordScreen} />

          {/* Asosiy Ilova */}
          <Root.Screen name="Main" component={BottomTabNavigator} />
        </Root.Navigator>
        
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, backgroundColor: colors.bg, justifyContent: 'center', alignItems: 'center' }
});