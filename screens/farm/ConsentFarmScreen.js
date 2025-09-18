import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView, Dimensions, ImageBackground, StatusBar, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';

const { width } = Dimensions.get('window');
const backgroundImage = require('../../assets/images/background2.png');

const ConsentScreen = () => {
  const navigation = useNavigation();
  const [fontsLoaded] = useFonts({
    'NotoSansThai-Bold': require('../../assets/fonts/NotoSansThai-Bold.ttf'),
    'NotoSansThai-Regular': require('../../assets/fonts/NotoSansThai-Regular.ttf'),
  });

  const handleAccept = () => {
    console.log('User accepted the terms.');
    navigation.navigate('MainFarmScreen');
  };

  const handleDecline = () => {
    console.log('User declined the terms.');
    navigation.navigate('ProfileScreen');
  };

  const handleGoBack = () => {
    if (navigation && navigation.goBack) {
      navigation.goBack();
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
    <ImageBackground source={backgroundImage} style={styles.backgroundImage} resizeMode="cover">
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="light" backgroundColor="#6C9754" />
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerIcon} onPress={handleGoBack}>
            <Icon name="chevron-left" size={40} color="#fff" />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, styles.boldFont]}>ความยินยอม</Text>
          <TouchableOpacity style={styles.headerIcon}>
            <Icon name="bell-outline" size={24} color="#fff" />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollViewContent}>
          <View style={styles.card}>
            <Text style={[styles.cardTitle, styles.boldFont]}>การเก็บรวบรวมและใช้ข้อมูลส่วนบุคคล</Text>
            <Text style={[styles.cardText, styles.regularFont]}>
              แอป FARM MART SUT มีความจำเป็นต้องเก็บรวบรวมและใช้ข้อมูลส่วนบุคคลของท่าน...
            </Text>

            <TouchableOpacity style={[styles.button, styles.acceptButton]} onPress={handleAccept}>
              <Text style={[styles.buttonText, styles.boldFont]}>ยอมรับ</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.declineButton]} onPress={handleDecline}>
              <Text style={[styles.buttonText, styles.boldFont]}>ปฏิเสธ</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: { flex: 1 },
  safeArea: { flex: 1, backgroundColor: 'transparent' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#6C9754', paddingHorizontal: 15, paddingVertical: 15 },
  headerIcon: { padding: 5 },
  headerTitle: { color: '#FFF', fontSize: 20 },
  notificationBadge: { position: 'absolute', right: 0, top: 5, backgroundColor: '#FF0000', borderRadius: 5, width: 10, height: 10 },
  scrollViewContent: { flexGrow: 1, paddingTop: 40, alignItems: 'center', paddingHorizontal: 20 },
  card: { backgroundColor: '#FFF', borderRadius: 20, width: width * 0.9, padding: 25, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 5, elevation: 3 },
  cardTitle: { fontSize: 18, marginBottom: 15, color: '#333', textAlign: 'center' },
  cardText: { fontSize: 14, color: '#555', textAlign: 'justify', marginBottom: 15, lineHeight: 22 },
  button: { paddingVertical: 12, borderRadius: 15, alignItems: 'center', width: '100%', marginTop: 15, elevation: 3 },
  acceptButton: { backgroundColor: '#6C9754' },
  declineButton: { backgroundColor: '#D15858' },
  buttonText: { color: '#FFF', fontSize: 18 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  boldFont: { fontFamily: 'NotoSansThai-Bold' },
  regularFont: { fontFamily: 'NotoSansThai-Regular' },
});

export default ConsentScreen;
