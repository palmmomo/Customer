import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Dimensions,
  ImageBackground,
  Platform,
  StatusBar,
  Alert
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { SafeAreaView as ExpoSafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

// Please ensure you have the required font files and the background image in your project
const backgroundImage = require('../assets/images/background2.png');

const ConsentScreen = () => {
  const navigation = useNavigation();
  const [fontsLoaded] = useFonts({
    'NotoSansThai-Bold': require('../assets/fonts/NotoSansThai-Bold.ttf'),
    'NotoSansThai-Regular': require('../assets/fonts/NotoSansThai-Regular.ttf'),
  });

  const handleGoBack = () => {
    // Navigate back to the previous screen (AddressForm)
    if (navigation && navigation.goBack) {
      navigation.goBack();
    } else {
      Alert.alert('Navigation Error', 'Navigation is not available. Please ensure your component is wrapped in a navigator.');
    }
  };

  const handleDecline = () => {
    // Logic for handling the 'Decline' action goes here
    console.log('User declined the terms.');
    navigation.navigate('ProfileScreen');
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
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <ExpoSafeAreaView style={styles.safeAreaHeader}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
            <Icon
              name="chevron-left"
              size={30}
              color="#FFF"
              style={styles.backIcon}
            />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, styles.boldFont]}>ความยินยอม</Text>
          <View style={styles.placeholder} /> {/* Placeholder เพื่อให้หัวข้ออยู่ตรงกลาง */}
        </View>
      </ExpoSafeAreaView>

      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.card}>
          <Text style={[styles.cardTitle, styles.boldFont]}>การเก็บรวบรวมและใช้ข้อมูลส่วนบุคคล</Text>
          <Text style={[styles.cardText, styles.regularFont]}>
            แอป FARM MART SUT มีความจำเป็นต้องเก็บรวบรวมและใช้ข้อมูลส่วนบุคคลของท่าน เช่น ชื่อ, อีเมล, ภาพถ่ายที่ท่านอัปโหลด, คะแนนจากการทำภารกิจ และพฤติกรรมการใช้งานบางประการ เพื่อใช้ในการพัฒนาและปรับปรุงประสบการณ์การใช้งานแอป แสดงผลคะแนนและภารกิจของผู้ใช้ ให้บริการระบบรางรางวัลและกิจกรรมต่าง ๆ อย่างเหมาะสม
          </Text>
          <Text style={[styles.cardText, styles.regularFont]}>
            ข้อมูลของท่านจะถูกจัดเก็บและใช้โดยคำนึงถึงความปลอดภัยและความเป็นส่วนตัวสูงสุด และจะไม่เปิดเผยหรือส่งต่อให้บุคคลภายนอกโดยปราศจากความยินยอม เว้นแต่เป็นกรณีที่กฎหมายกำหนด โดยการกด “ยอมรับ” ท่านตกลงให้เราเก็บรวบรวม ใช้ และประมวลผลข้อมูลส่วนบุคคลของท่านตามวัตถุประสงค์ข้างต้นและตามที่ระบุไว้ใน<Text style={[styles.linkText, styles.boldFont]}>นโยบายความเป็นส่วนตัว</Text>
          </Text>

          <TouchableOpacity
            style={[styles.button, styles.acceptButton]}
            onPress={() => navigation.navigate('MainFarmScreen')}
          >
            <Text style={[styles.buttonText, styles.boldFont]}>ยอมรับ</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.declineButton]} onPress={handleDecline}>
            <Text style={[styles.buttonText, styles.boldFont]}>ปฏิเสธ</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
  safeAreaHeader: {
    backgroundColor: '#6C9754',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#6C9754',
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  backButton: {
    padding: 5,
    borderRadius: 10,
  },
  backIcon: {
    // ปรับขนาดหรือตำแหน่งเพิ่มเติมหากจำเป็น
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 30, // ขนาดเท่ากับปุ่มย้อนกลับ
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingTop: 40,
    alignItems: 'center',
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
    fontSize: 18,
    marginBottom: 15,
    color: '#333',
    textAlign: 'center',
  },
  cardText: {
    fontSize: 14,
    color: '#555',
    textAlign: 'justify',
    marginBottom: 15,
    lineHeight: 22,
  },
  linkText: {
    color: '#6C9754',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  button: {
    paddingVertical: 12,
    borderRadius: 15,
    alignItems: 'center',
    width: '100%',
    marginTop: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  acceptButton: {
    backgroundColor: '#6C9754',
  },
  declineButton: {
    backgroundColor: '#D15858',
  },
  buttonText: {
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

export default ConsentScreen;
