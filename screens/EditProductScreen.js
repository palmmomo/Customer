import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  TextInput,
  Image,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute } from '@react-navigation/native';

// Component ย่อยสำหรับ Input Field + Label
const LabeledInput = ({ label, value, onChangeText, keyboardType = 'default' }) => (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
      placeholderTextColor="#aaa"
    />
  </View>
);

const EditProductScreen = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { productDetails } = route.params || {};

    // State for form inputs, pre-filled with dummy data
    const [stock, setStock] = useState('52');
    const [price, setPrice] = useState('15');
    const [score, setScore] = useState('8');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6C9754" />

      {/* UPDATED: Header to match the design style */}
      <View style={styles.headerSolidBackground}>
        <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                <Icon name="chevron-left" size={30} color="#FFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>แก้ไขรายละเอียดสินค้า</Text>
            <View style={{width: 30}} />
        </View>
      </View>
      
      <View style={styles.contentContainer}>
          {/* Background Images */}
          <Image
            source={require('../assets/images/background2.png')} // Using local background
            style={styles.backgroundImage}
            resizeMode="cover"
          />

        <ScrollView contentContainerStyle={styles.scrollContainer}>
            {/* Image Uploader - now shows the product image */}
            <TouchableOpacity style={styles.imageUploader}>
                <Image source={productDetails?.image || require('../assets/images/milk_placeholder.png')} style={styles.productImagePreview}/>
                <View style={styles.editImageIcon}>
                    <Icon name="pencil" size={20} color="#fff" />
                </View>
            </TouchableOpacity>

            {/* Form Inputs Container */}
            <View style={styles.formContainer}>
                <LabeledInput label="จำนวนของในคลัง" value={stock} onChangeText={setStock} keyboardType="numeric"/>
                <LabeledInput label="ราคา" value={price} onChangeText={setPrice} keyboardType="numeric"/>
                <LabeledInput label="คะแนน" value={score} onChangeText={setScore} keyboardType="numeric"/>
            </View>

            {/* Details Section */}
            <View style={styles.detailsContainer}>
                <Text style={styles.detailsTitle}>รายละเอียด</Text>
                <View style={styles.detailsContent}>
                    {/* Details content remains the same */}
                    <Text style={styles.detailText}><Text style={styles.detailLabel}>ประเภทสินค้า:</Text> นมพาสเจอร์ไรส์</Text>
                    <Text style={styles.detailText}><Text style={styles.detailLabel}>แหล่งที่มา:</Text> ฟาร์มโคนม มหาวิทยาลัยเทคโนโลยีสุรนารี (มทส.)</Text>
                </View>
            </View>
            
            {/* ADDED: Save Button */}
            <TouchableOpacity style={styles.saveButton} onPress={() => navigation.goBack()}>
                <Text style={styles.saveButtonText}>บันทึกข้อมูล</Text>
            </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#6C9754' },
  // Header styles to match other screens
  headerSolidBackground: { backgroundColor: '#6C9754', borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  headerContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 50, paddingBottom: 20},
  backButton: { padding: 5 },
  headerTitle: { fontSize: 22, color: '#FFF', fontFamily: 'NotoSansThai-Bold' },
  
  contentContainer: { flex: 1, backgroundColor: '#eef2f5' },
  backgroundImage: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.5 },
  scrollContainer: { padding: 20, paddingBottom: 40 },
  imageUploader: { height: 180, width: '60%', alignSelf: 'center', justifyContent: 'center', alignItems: 'center', borderRadius: 16, marginBottom: 20 },
  productImagePreview: { width: '100%', height: '100%', borderRadius: 15, borderWidth: 2, borderColor: '#fff' },
  editImageIcon: { position: 'absolute', bottom: 10, right: 10, backgroundColor: '#6C9754', padding: 8, borderRadius: 20 },
  formContainer: { backgroundColor: 'rgba(255, 255, 255, 0.9)', padding: 20, paddingTop: 30, borderRadius: 20, marginBottom: 20 },
  inputGroup: { marginBottom: 15 },
  label: { fontSize: 16, color: '#333', marginBottom: 8, fontFamily: 'NotoSansThai-Regular' },
  input: { backgroundColor: '#f0f2f5', borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 25, paddingHorizontal: 20, paddingVertical: 12, fontSize: 16 },
  detailsContainer: { backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: 20, padding: 20 },
  detailsTitle: { fontSize: 18, fontFamily: 'NotoSansThai-Bold', marginBottom: 10 },
  detailsContent: { borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 16, padding: 15 },
  detailText: { fontSize: 14, color: '#333', lineHeight: 22, marginBottom: 5, fontFamily: 'NotoSansThai-Regular' },
  detailLabel: { fontFamily: 'NotoSansThai-Bold' },
  saveButton: { backgroundColor: '#6C9754', borderRadius: 25, paddingVertical: 15, alignItems: 'center', marginTop: 20 },
  saveButtonText: { color: '#fff', fontSize: 16, fontFamily: 'NotoSansThai-Bold' },
});

export default EditProductScreen;

