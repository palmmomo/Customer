import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Dimensions, Image, ImageBackground, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

const backgroundImage = require('../assets/images/background2.png');
const profilePic = require('../assets/images/profile_pic_placeholder.png');

export default function ProfileScreen() {
  const navigation = useNavigation();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const [fontsLoaded] = useFonts({
    'NotoSansThai-Bold': require('../assets/fonts/NotoSansThai-Bold.ttf'),
    'NotoSansThai-Regular': require('../assets/fonts/NotoSansThai-Regular.ttf'),
  });

  const handleSaveProfile = () => {
    console.log('Profile saved!');
    console.log('First Name:', firstName);
    console.log('Last Name:', lastName);
    
    // Navigate to the Address screen
    if (navigation && navigation.navigate) {
      navigation.navigate('AddressScreen');
    } else {
      Alert.alert('Navigation Error', 'Navigation is not available.');
    }
  };
  
  const handleCancel = () => {
    // Navigate back to the User Selection screen
    if (navigation && navigation.navigate) {
      navigation.navigate('UserSelectionScreen');
    } else {
      Alert.alert('Navigation Error', 'Navigation is not available.');
    }
  };
  
  const handleGoBack = () => {
    // Navigate back to the User Selection screen
    if (navigation && navigation.navigate) {
      navigation.navigate('UserSelectionScreen');
    } else {
      Alert.alert('Navigation Error', 'Navigation is not available.');
    }
  };

  if (!fontsLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.regularFont}>Loading...</Text>
      </View>
    );
  }

  return (
    <ImageBackground
      source={backgroundImage}
      style={styles.background}
    >
      <StatusBar style="light" backgroundColor="#6C9754" />
      <SafeAreaView style={styles.safeArea}>
        {/* Header Bar */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
            <MaterialCommunityIcons name="chevron-left" size={40} color="#FFF" />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, styles.boldFont]}>โปรไฟล์</Text>
          <TouchableOpacity style={styles.notificationButton}>
            <MaterialCommunityIcons name="bell-outline" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* Main Content Area */}
        <View style={styles.container}>
          <View style={styles.card}>
            {/* Profile Title */}
            <Text style={[styles.cardTitle, styles.boldFont]}>ตั้งโปรไฟล์</Text>

            {/* Profile Picture */}
            <View style={styles.profilePicContainer}>
              <Image
                source={profilePic}
                style={styles.profilePic}
              />
              <TouchableOpacity style={styles.uploadButton}>
                <MaterialCommunityIcons name="upload" size={24} color="#FFF" />
              </TouchableOpacity>
            </View>

            {/* Name Input */}
            <Text style={[styles.label, styles.boldFont]}>ชื่อ</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={[styles.textInput, styles.regularFont]}
                placeholder="GoFu"
                placeholderTextColor="#808080"
                value={firstName}
                onChangeText={setFirstName}
              />
            </View>

            {/* Surname Input */}
            <Text style={[styles.label, styles.boldFont]}>นามสกุล</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={[styles.textInput, styles.regularFont]}
                placeholder="Guture"
                placeholderTextColor="#808080"
                value={lastName}
                onChangeText={setLastName}
              />
            </View>

            {/* Action Buttons */}
            <TouchableOpacity style={styles.saveButton} onPress={handleSaveProfile}>
              <Text style={[styles.saveButtonText, styles.boldFont]}>เสร็จสิ้น</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
              <Text style={[styles.cancelButtonText, styles.boldFont]}>ยกเลิก</Text>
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
  },
  notificationButton: {
    padding: 5,
  },
  container: {
    flex: 1,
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
  cardTitle: {
    fontSize: 24,
    marginBottom: 18,
    color: '#333',
  },
  profilePicContainer: {
    position: 'relative',
    marginBottom: 20,
    width: 120, // To maintain aspect ratio for the new image style
    height: 120,
  },
  profilePic: {
    width: '100%',
    height: '100%',
    borderRadius: 60,
    borderColor: '#A6B2D1',
    borderWidth: 8,
  },
  uploadButton: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: '#D15858',
    borderRadius: 20,
    padding: 5,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    alignSelf: 'flex-start',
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
  textInput: {
    flex: 1,
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: '#6C9754',
    paddingVertical: 10,
    borderRadius: 15,
    alignItems: 'center',
    width: '100%',
    marginTop: 20,
  },
  saveButtonText: {
    color: '#FFF',
    fontSize: 18,
  },
  cancelButton: {
    backgroundColor: '#D15858',
    paddingVertical: 10,
    borderRadius: 15,
    alignItems: 'center',
    width: '100%',
    marginTop: 10,
  },
  cancelButtonText: {
    color: '#FFF',
    fontSize: 18,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  boldFont: {
    fontFamily: 'NotoSansThai-Bold',
  },
  regularFont: {
    fontFamily: 'NotoSansThai-Regular',
  },
});
