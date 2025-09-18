import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Dimensions, Image, ImageBackground, StatusBar } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';

const { width } = Dimensions.get('window');

export default function LoginScreen() {
  const navigation = useNavigation();
  const [emailOrId, setEmailOrId] = useState('');
  const [password, setPassword] = useState('');

  const [fontsLoaded] = useFonts({
    'NotoSansThai-Bold': require('../assets/fonts/NotoSansThai-Bold.ttf'),
  });

  const handleLogin = () => {
    // Logic for handling login (e.g., API call)
    console.log('Email/ID:', emailOrId);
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
      source={require('../assets/images/background2.png')}
      style={styles.background}
    >
      <StatusBar style="light" backgroundColor="#6C9754" />
      <SafeAreaView style={styles.safeArea}>
        {/* Header Bar */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="chevron-left" size={40} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>เข้าสู่ระบบ</Text>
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
            
            {/* Email/ID Input */}
            <Text style={styles.label}>อีเมล/รหัสประจำตัวนักศึกษา</Text>
            <View style={styles.inputContainer}>
              <MaterialCommunityIcons name="email-outline" size={20} color="#808080" style={styles.icon} />
              <TextInput
                style={styles.textInput}
                placeholder="GoFuture@gmail.com"
                placeholderTextColor="#B0B0B0"
                value={emailOrId}
                onChangeText={setEmailOrId}
              />
            </View>

            {/* Password Input */}
            <Text style={styles.label}>รหัสผ่าน/รหัสบัตรประจำตัวประชาชน</Text>
            <View style={styles.inputContainer}>
              <MaterialCommunityIcons name="lock-outline" size={20} color="#808080" style={styles.icon} />
              <TextInput
                style={styles.textInput}
                placeholder="*************"
                placeholderTextColor="#B0B0B0"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>

            <TouchableOpacity style={styles.forgotPasswordButton}>
              <Text style={styles.forgotPasswordText}>ลืมรหัสผ่าน?</Text>
            </TouchableOpacity>

            {/* Login Button */}
            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
              <Text style={styles.loginButtonText}>เข้าสู่ระบบ</Text>
            </TouchableOpacity>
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
    paddingTop: 40,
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
  },
  forgotPasswordButton: {
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#EBB12D',
    fontFamily: 'NotoSansThai-Regular',
  },
  loginButton: {
    backgroundColor: '#6C9754',
    paddingVertical: 10,
    borderRadius: 15,
    alignItems: 'center',
    width: '100%',
  },
  loginButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'NotoSansThai-Bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
