import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password123');
  const { login, isLoading } = useAuth();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      await login(email, password);
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Login failed');
    }
  };

  const handleSignupPress = () => {
    navigation.navigate('Signup');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: 'center',
            paddingHorizontal: 24,
            paddingVertical: 40,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={{ marginBottom: 40, alignItems: 'center' }}>
            <Text style={{ fontSize: 32, fontFamily: 'Inter-Bold', color: '#1F2937', marginBottom: 8 }}>
              Welcome Back
            </Text>
            <Text style={{ fontSize: 16, color: '#6B7280', fontFamily: 'Inter-Regular' }}>
              Sign in to your ShopHub account
            </Text>
          </View>

          {/* Demo Credentials */}
          <View style={{ backgroundColor: '#F3F4F6', padding: 16, borderRadius: 8, marginBottom: 24 }}>
            <Text style={{ fontSize: 12, color: '#6B7280', fontFamily: 'Inter-SemiBold', marginBottom: 8 }}>
              Demo Credentials:
            </Text>
            <Text style={{ fontSize: 13, color: '#1F2937', fontFamily: 'Inter-Regular', marginBottom: 4 }}>
              Email: demo@example.com
            </Text>
            <Text style={{ fontSize: 13, color: '#1F2937', fontFamily: 'Inter-Regular' }}>
              Password: password123
            </Text>
          </View>

          {/* Email Input */}
          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#1F2937', marginBottom: 8 }}>
              Email
            </Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              placeholderTextColor="#D1D5DB"
              keyboardType="email-address"
              autoCapitalize="none"
              editable={!isLoading}
              style={{
                borderWidth: 1,
                borderColor: '#D1D5DB',
                borderRadius: 8,
                paddingHorizontal: 16,
                paddingVertical: 12,
                fontSize: 16,
                fontFamily: 'Inter-Regular',
                color: '#1F2937',
                backgroundColor: '#FFFFFF',
              }}
            />
          </View>

          {/* Password Input */}
          <View style={{ marginBottom: 32 }}>
            <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#1F2937', marginBottom: 8 }}>
              Password
            </Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              placeholderTextColor="#D1D5DB"
              secureTextEntry
              editable={!isLoading}
              style={{
                borderWidth: 1,
                borderColor: '#D1D5DB',
                borderRadius: 8,
                paddingHorizontal: 16,
                paddingVertical: 12,
                fontSize: 16,
                fontFamily: 'Inter-Regular',
                color: '#1F2937',
                backgroundColor: '#FFFFFF',
              }}
            />
          </View>

          {/* Login Button */}
          <TouchableOpacity
            onPress={handleLogin}
            disabled={isLoading}
            style={{
              backgroundColor: isLoading ? '#D1D5DB' : '#2563EB',
              paddingVertical: 14,
              borderRadius: 8,
              alignItems: 'center',
              marginBottom: 16,
            }}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={{ color: '#FFFFFF', fontSize: 16, fontFamily: 'Inter-SemiBold' }}>
                Sign In
              </Text>
            )}
          </TouchableOpacity>

          {/* Signup Link */}
          <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 14, color: '#6B7280', fontFamily: 'Inter-Regular' }}>
              Don't have an account?{' '}
            </Text>
            <TouchableOpacity onPress={handleSignupPress} disabled={isLoading}>
              <Text style={{ fontSize: 14, color: '#2563EB', fontFamily: 'Inter-SemiBold' }}>
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
