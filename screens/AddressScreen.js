import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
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
import { useFonts } from 'expo-font';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

// Please ensure the following font files are in your assets/fonts folder:
// NotoSansThai-Bold.ttf
// NotoSansThai-Regular.ttf
// And the image background2.png is in your assets/images folder.
const backgroundImage = require('../assets/images/background2.png');

const AddressForm = () => {
  const navigation = useNavigation();
  const [addressData, setAddressData] = useState({
    buildingName: '',
    addressType: '',
    subDistrict: '',
    district: '',
    province: '',
    postalCode: '',
    recipientName: '',
    phoneNumber: '',
    additionalNotes: ''
  });

  const [fontsLoaded] = useFonts({
    'NotoSansThai-Bold': require('../assets/fonts/NotoSansThai-Bold.ttf'),
    'NotoSansThai-Regular': require('../assets/fonts/NotoSansThai-Regular.ttf'),
  });

  const handleChange = (name, value) => {
    setAddressData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSave = () => {
    console.log('Address Data:', addressData);
    // Navigate to the 'Consent' screen as defined in App.js
    if (navigation && navigation.navigate) {
      navigation.navigate('Consent');
    } else {
      Alert.alert('Navigation Error', 'Navigation is not available. Please ensure your component is wrapped in a navigator.');
    }
  };
  
  const handleCancel = () => {
    // Navigate back to the 'ProfileScreen'
    if (navigation && navigation.navigate) {
      navigation.navigate('ProfileScreen');
    } else {
      Alert.alert('Navigation Error', 'Navigation is not available.');
    }
  };
  
  const handleGoBack = () => {
    // Navigate back to the 'ProfileScreen'
    if (navigation && navigation.navigate) {
      navigation.navigate('ProfileScreen');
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
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="light" backgroundColor="#6C9754" />
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerIcon} onPress={handleGoBack}>
            <Icon name="chevron-left" size={40} color="#fff" />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, styles.boldFont]}>ตั้งที่อยู่</Text>
          <TouchableOpacity style={styles.headerIcon}>
            {/* Change icon to bell-outline */}
            <Icon name="bell-outline" size={24} color="#fff" />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollViewContent}>
          <View style={styles.card}>
            <Text style={[styles.mainTitle, styles.boldFont]}>ที่อยู่ตั้งต้น</Text>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, styles.boldFont]}>ข้อมูลที่อยู่</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={[styles.input, styles.regularFont]}
                  placeholder="ชื่อหอพัก/อาคาร"
                  placeholderTextColor="#808080"
                  onChangeText={(text) => handleChange('buildingName', text)}
                  value={addressData.buildingName}
                />
              </View>
              <View style={styles.inputContainer}>
                <TextInput
                  style={[styles.input, styles.regularFont]}
                  placeholder="ประเภทที่อยู่ เช่น บ้าน, หอพัก, ที่ทำงาน"
                  placeholderTextColor="#808080"
                  onChangeText={(text) => handleChange('addressType', text)}
                  value={addressData.addressType}
                />
              </View>
              <View style={styles.inputContainer}>
                <TextInput
                   style={[styles.input, styles.regularFont]}
                  placeholder="ตำบล"
                  placeholderTextColor="#808080"
                  onChangeText={(text) => handleChange('subDistrict', text)}
                  value={addressData.subDistrict}
                />
              </View>
              <View style={styles.inputContainer}>
                <TextInput
                  style={[styles.input, styles.regularFont]}
                  placeholder="อำเภอ"
                  placeholderTextColor="#808080"
                  onChangeText={(text) => handleChange('district', text)}
                  value={addressData.district}
                />
              </View>
              <View style={styles.inputContainer}>
                <TextInput
                  style={[styles.input, styles.regularFont]}
                  placeholder="จังหวัด"
                  placeholderTextColor="#808080"
                  onChangeText={(text) => handleChange('province', text)}
                  value={addressData.province}
                />
              </View>
              <View style={styles.inputContainer}>
                <TextInput
                  style={[styles.input, styles.regularFont]}
                  placeholder="รหัสไปรษณีย์"
                  placeholderTextColor="#808080"
                  onChangeText={(text) => handleChange('postalCode', text)}
                  value={addressData.postalCode}
                  keyboardType="numeric"
                />
              </View>
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, styles.boldFont]}>ข้อมูลผู้รับ</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={[styles.input, styles.regularFont]}
                  placeholder="ชื่อ"
                  placeholderTextColor="#808080"
                  onChangeText={(text) => handleChange('recipientName', text)}
                  value={addressData.recipientName}
                />
              </View>
              <View style={styles.inputContainer}>
                <TextInput
                  style={[styles.input, styles.regularFont]}
                  placeholder="เบอร์โทรศัพท์"
                  placeholderTextColor="#808080"
                  onChangeText={(text) => handleChange('phoneNumber', text)}
                  value={addressData.phoneNumber}
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, styles.boldFont]}>ระบุโน้ตเพิ่มเติม</Text>
              <View style={styles.inputContainer}>
                <TextInput
                   style={[styles.input, styles.regularFont]}
                  placeholder=" เช่น หลังคาที่เขียว ตรงข้ามร้านสะดวกซื้อ"
                  placeholderTextColor="#808080"
                  onChangeText={(text) => handleChange('additionalNotes', text)}
                  value={addressData.additionalNotes}
                  multiline
                  textAlignVertical='bottom'
                />
              </View>
            </View>

            <TouchableOpacity
              style={styles.mapButton}
              onPress={() => navigation.navigate('MapScreen')}>
              <Icon name="map" size={24} color="#5cb85c" style={styles.mapIcon} />
              <Text style={[styles.mapButtonText, styles.boldFont]}>เลือกบนแผนที่</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.saveButton]}
              onPress={handleSave}>
              <Text style={[styles.buttonText, styles.boldFont]}>บันทึก</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={handleCancel}>
              <Text style={[styles.buttonText, styles.boldFont]}>ยกเลิก</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#6C9754',
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  headerIcon: {
    padding: 5,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 20,
  },
  notificationBadge: {
    position: 'absolute',
    right: 0,
    top: 5,
    backgroundColor: '#FF0000',
    borderRadius: 5,
    width: 10,
    height: 10,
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
  mainTitle: {
    fontSize: 24,
    marginBottom: 18,
    color: '#333',
  },
  section: {
    width: '100%',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    marginBottom: 8,
    color: '#555',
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
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 10,
  },
  mapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 15,
    paddingVertical: 10,
    marginBottom: 20,
    width: '100%',
  },
  mapIcon: {
    marginRight: 10,
    color: '#333',
  },
  mapButtonText: {
    color: '#333',
    fontSize: 16,
  },
  button: {
    paddingVertical: 10,
    borderRadius: 15,
    alignItems: 'center',
    width: '100%',
    marginTop: 10,
  },
  saveButton: {
    backgroundColor: '#6C9754',
  },
  cancelButton: {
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

export default AddressForm;
