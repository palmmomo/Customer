import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions, ImageBackground } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';

const { width } = Dimensions.get('window');

export default function UserSelectionScreen() {
  const navigation = useNavigation();

  const [fontsLoaded] = useFonts({
    'NotoSansThai-Bold': require('../../assets/fonts/NotoSansThai-Bold.ttf'),
  });

  const handleSelectUserType = (userType) => {
    if (userType === 'Student') {
      navigation.navigate('Login');
    } else if (userType === 'General') {
      navigation.navigate('Register');
    } else if (userType === 'Personnel') {
      navigation.navigate('LoginFarmScreen');
    }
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
      source={require('../../assets/images/background.png')}
      style={styles.background}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Header Bar */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="chevron-left" size={40} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>ประเภทผู้ใช้</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Main Content Area */}
        <View style={styles.container}>
          <Text style={styles.mainTitle}>โปรดเลือกประเภทผู้ใช้ของท่าน</Text>

          {/* Student Card */}
          <View style={styles.card}>
            <View style={styles.cardContent}>
              <MaterialCommunityIcons name="school" size={50} color="#000" style={styles.icon} />
              <Text style={styles.cardText}>นักศึกษา</Text>
            </View>
            <TouchableOpacity
              style={styles.cardButton}
              onPress={() => handleSelectUserType('Student')}
            >
              <Text style={styles.cardButtonText}>เลือก</Text>
            </TouchableOpacity>
          </View>
          
          {/* General Public Card */}
          <View style={styles.card}>
            <View style={styles.cardContent}>
              <MaterialCommunityIcons name="account-group" size={50} color="#000" style={styles.icon} />
              <Text style={styles.cardText}>บุคคลทั่วไป</Text>
            </View>
            <TouchableOpacity
              style={styles.cardButton}
              onPress={() => handleSelectUserType('General')}
            >
              <Text style={styles.cardButtonText}>เลือก</Text>
            </TouchableOpacity>
          </View>
          
          {/* Personnel Card */}
          <View style={styles.card}>
            <View style={styles.cardContent}>
              <MaterialCommunityIcons name="briefcase-account" size={50} color="#000" style={styles.icon} />
              <Text style={styles.cardText}>พนักงานฟาร์ม</Text>
            </View>
            <TouchableOpacity
              style={styles.cardButton}
              onPress={() => handleSelectUserType('Personnel')}
            >
              <Text style={styles.cardButtonText}>เลือก</Text>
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
    alignItems: 'center',
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  mainTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    fontFamily: 'NotoSansThai-Bold',
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 20,
    marginBottom: 25,
    width: width * 0.9,
    paddingVertical: 20,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 15,
  },
  cardText: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'NotoSansThai-Bold',
  },
  cardButton: {
    backgroundColor: '#6C9754',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 15,
  },
  cardButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'NotoSansThai-Bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
