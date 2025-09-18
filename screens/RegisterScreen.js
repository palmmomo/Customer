import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Dimensions, ImageBackground, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

export default function RegisterScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [fontsLoaded] = useFonts({
    'NotoSansThai-Bold': require('../assets/fonts/NotoSansThai-Bold.ttf'),
    'NotoSansThai-Regular': require('../assets/fonts/NotoSansThai-Regular.ttf'),
  });

  const handleRegister = () => {
    // Logic for handling registration
    console.log('Email:', email);
    console.log('Password:', password);
    
    // แก้ไขชื่อจาก 'Profile' เป็น 'ProfileScreen' เพื่อให้ตรงกับ App.js
    navigation.navigate('ProfileScreen');
  };

  if (!fontsLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <Text>กำลังโหลด...</Text>
      </View>
    );
  }

  return (
    <ImageBackground
      source={require('../assets/images/background.png')}
      style={styles.background}
    >
      <StatusBar style="light" backgroundColor="#6C9754" />
      <SafeAreaView style={styles.safeArea}>
        {/* Header Bar */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="chevron-left" size={40} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>ลงทะเบียน</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Main Content Area */}
        <View style={styles.container}>
          <View style={styles.card}>
            {/* Logo */}
            <Image
              source={require('../assets/images/farm_mart_logo.png')}
              style={styles.logo}
            />
            
            {/* Email Input */}
            <Text style={styles.label}>อีเมล</Text>
            <View style={styles.inputContainer}>
              <MaterialCommunityIcons name="email-outline" size={20} color="#808080" style={styles.icon} />
              <TextInput
                style={styles.textInput}
                placeholder="กรอกอีเมล"
                placeholderTextColor="#B0B0B0"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {/* Password Input */}
            <Text style={styles.label}>รหัสผ่าน</Text>
            <View style={styles.inputContainer}>
              <MaterialCommunityIcons name="lock-outline" size={20} color="#808080" style={styles.icon} />
              <TextInput
                style={styles.textInput}
                placeholder="กรอกรหัสผ่าน"
                placeholderTextColor="#B0B0B0"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>

            <TouchableOpacity style={styles.forgotPasswordButton}>
              <Text style={styles.forgotPasswordText}>ลืมรหัสผ่าน?</Text>
            </TouchableOpacity>

            {/* Register Button */}
            <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
              <Text style={styles.registerButtonText}>ลงทะเบียน</Text>
            </TouchableOpacity>

            {/* Separator */}
            <View style={styles.separatorContainer}>
              <View style={styles.separatorLine} />
              <Text style={styles.separatorText}>หรือลงทะเบียนด้วย</Text>
              <View style={styles.separatorLine} />
            </View>

            {/* Social Media Buttons */}
            <View style={styles.socialButtonsContainer}>
              <TouchableOpacity>
                <MaterialCommunityIcons name="google" size={24} color="#DB4437" />
              </TouchableOpacity>
              <TouchableOpacity>
                <MaterialCommunityIcons name="facebook" size={24} color="#4267B2" />
              </TouchableOpacity>
              <TouchableOpacity>
                <MaterialCommunityIcons name="apple" size={24} color="#000" />
              </TouchableOpacity>
            </View>
            
            {/* Login Link */}
            <View style={styles.linkContainer}>
              <Text style={styles.linkText}>เป็นสมาชิกอยู่แล้ว? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.linkButtonText}>เข้าสู่ระบบ</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  background: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#6C9754',
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'NotoSansThai-Bold',
  },
  placeholder: {
    width: 30,
  },
  container: {
    flex: 1,
    //backgroundColor: 'rgba(232, 245, 233, 0.8)',
    alignItems: 'center',
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    width: width * 0.9,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  logo: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    alignSelf: 'flex-start',
    fontFamily: 'NotoSansThai-Bold',
    color: '#333',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 15,
    marginBottom: 15,
    paddingHorizontal: 15,
    height: 50,
    width: '100%',
  },
  icon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'NotoSansThai-Regular',
    paddingVertical: 10,
  },
  forgotPasswordButton: {
    alignSelf: 'flex-start', // Adjusted alignment
    marginBottom: 20,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#EBB12D',
    fontFamily: 'NotoSansThai-Regular',
  },
  registerButton: {
    backgroundColor: '#6C9754',
    paddingVertical: 12,
    borderRadius: 15,
    alignItems: 'center',
    width: '100%',
    marginTop: 10,
  },
  registerButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'NotoSansThai-Bold',
  },
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
    width: '100%',
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  separatorText: {
    marginHorizontal: 10,
    color: '#808080',
    fontFamily: 'NotoSansThai-Regular',
    fontSize: 14,
  },
  socialButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '60%',
    marginBottom: 20,
  },
 
  linkContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  linkText: {
    fontFamily: 'NotoSansThai-Regular',
    color: '#333',
    fontSize: 14,
  },
  linkButtonText: {
    fontFamily: 'NotoSansThai-Bold',
    color: '#EBB12D',
    fontSize: 14,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
