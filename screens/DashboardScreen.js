import React from 'react';
import {
  SafeAreaView, View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar, Image, Dimensions,
  Platform, ImageBackground // <-- Added ImageBackground
} from 'react-native';
// --- ICON CHANGE: Switched to MaterialCommunityIcons for consistency ---
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { LineChart } from 'react-native-chart-kit';
import { useNavigation } from '@react-navigation/native';

const screenWidth = Dimensions.get('window').width;

// --- DUMMY DATA ---

const summaryData = [
  // --- ICON CHANGE: Updated icon names for MaterialCommunityIcons ---
  { title: 'ยอดขายวันนี้', value: '฿12,500', icon: 'cash', color: '#4caf50' },
  { title: 'ออเดอร์', value: '89', icon: 'cart-outline', color: '#ff9800' },
  { title: 'สินค้าคงคลัง', value: '1,204', icon: 'package-variant-closed', color: '#2196f3' },
  { title: 'ลูกค้าใหม่', value: '12', icon: 'account-plus-outline', color: '#e91e63' },
];

const chartData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    { data: [3.5, 2, 4.2, 1.2, 5.1, 4.5], color: (opacity = 1) => `rgba(255, 123, 0, ${opacity})`, strokeWidth: 2.5 },
    { data: [1.8, 1.8, 2.5, 5, 3, 2.8], color: (opacity = 1) => `rgba(0, 123, 255, ${opacity})`, strokeWidth: 2.5 },
  ],
};

const productReportChartData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
  datasets: [
    { data: [40, 35, 65, 45, 50], color: (opacity = 1) => `rgba(134, 65, 244, ${opacity})`, strokeWidth: 2 },
    { data: [55, 60, 50, 70, 65], color: (opacity = 1) => `rgba(255, 99, 132, ${opacity})`, strokeWidth: 2 },
    { data: [35, 45, 70, 80, 90], color: (opacity = 1) => `rgba(54, 162, 235, ${opacity})`, strokeWidth: 2 },
  ],
};

const legendData = [
    { name: 'นมโคแท้ รสจืด', color: 'rgba(134, 65, 244, 1)' },
    { name: 'นมโคแท้ รสช็อคโกแลต', color: 'rgba(255, 99, 132, 1)' },
    { name: 'นมสดสตรอเบอร์รี่', color: 'rgba(54, 162, 235, 1)' },
];

// --- IMAGE CHANGE: Using local images with require() ---
// ! หมายเหตุ: กรุณาเปลี่ยน path ให้ตรงกับที่เก็บรูปภาพในโปรเจกต์ของคุณ
const bestSellingProducts = [
    { id: '1', name: 'นมโคแท้ รสจืด', code: 'mk123456789', image: require('../assets/images/milk_placeholder.png') },
    { id: '2', name: 'นมโคแท้ รสช็อคโกแลต', code: 'mk123456790', image: require('../assets/images/milk_chocolate_placeholder.png') },
    { id: '3', name: 'นมสดสตรอเบอร์รี่', code: 'mk123456791', image: require('../assets/images/milk_strawberry_placeholder.png') },
    { id: '4', name: 'นมโคแท้ รสจืด', code: 'mk123456792', image: require('../assets/images/milk_placeholder.png') },
    { id: '5', name: 'นมโคแท้ รสช็อคโกแลต', code: 'mk123456793', image: require('../assets/images/milk_chocolate_placeholder.png') },
];

// --- BACKGROUND IMAGE: Using local image ---
const mainBackgroundImage = require('../assets/images/background2.png');

// --- COMPONENT ---

const DashboardScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6C9754" />
      
      {/* --- LAYOUT CHANGE: Using ImageBackground --- */}
      <ImageBackground source={mainBackgroundImage} style={styles.mainBackgroundImage} resizeMode="cover">
        
        {/* --- HEADER CHANGE: Updated to match the new style --- */}
        <View style={styles.headerSolidBackground}>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
              <Icon name="chevron-left" size={32} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>แดชบอร์ด</Text>
            <View style={styles.headerIcons}>
              <TouchableOpacity style={styles.headerButton}><Icon name="bell-outline" size={28} color="#fff" /></TouchableOpacity>
              <TouchableOpacity style={[styles.headerButton, {marginLeft: 10}]}><Icon name="shopping-outline" size={28} color="#fff" /></TouchableOpacity>
            </View>
          </View>
        </View>
        
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          
          {/* Dashboard Summary */}
          <View style={styles.summaryGrid}>
            {summaryData.map((item, index) => (
              <View key={index} style={styles.summaryCard}>
                <Icon name={item.icon} size={28} color={item.color} />
                <Text style={styles.summaryValue}>{item.value}</Text>
                <Text style={styles.summaryTitle}>{item.title}</Text>
              </View>
            ))}
          </View>

          {/* Sales Chart Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>ยอดการขาย</Text>
            <LineChart data={chartData} width={screenWidth - 40} height={220} chartConfig={chartConfig} bezier style={styles.chartStyle} />
          </View>
          
          {/* Best Selling Products Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>สินค้าขายดี 5 อันดับ</Text>
            {bestSellingProducts.map((item, index) => (
              <View key={item.id} style={[styles.productRow, index === bestSellingProducts.length - 1 && styles.lastProductRow]}>
                <View style={styles.productRankContainer}>
                  <Text style={styles.productRank}>{index + 1}</Text>
                </View>
                <Image source={item.image} style={styles.productImage} />
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{item.name}</Text>
                  <Text style={styles.productCode}>รหัส: {item.code}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Product Report Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>รายงานสินค้า</Text>
            <LineChart data={productReportChartData} width={screenWidth - 40} height={220} chartConfig={reportChartConfig} bezier style={styles.chartStyle}/>
            <View style={styles.legendContainer}>
              {legendData.map((item, index) => (
                <View key={index} style={styles.legendItem}>
                  <View style={[styles.legendColor, { backgroundColor: item.color }]} />
                  <Text style={styles.legendText}>{item.name}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Help Center Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>ศูนย์ช่วยเหลือ</Text>
            <TouchableOpacity style={styles.helpButton}>
              {/* --- ICON CHANGE: Updated icon names --- */}
              <Icon name="chat-processing-outline" size={24} color="#007bff" style={styles.helpIcon} />
              <Text style={styles.helpText}>แชทกับเรา</Text>
              <Icon name="chevron-right" size={22} color="#b0b0b0" />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.helpButton, styles.lastHelpButton]}>
              <Icon name="shield-check-outline" size={24} color="#673ab7" style={styles.helpIcon} />
              <Text style={styles.helpText}>ประกาศความเป็นส่วนตัว</Text>
              <Icon name="chevron-right" size={22} color="#b0b0b0" />
            </TouchableOpacity>
          </View>

        </ScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
};

// --- STYLING ---

const chartConfig = {
  backgroundColor: '#ffffff', backgroundGradientFrom: '#ffffff', backgroundGradientTo: '#ffffff',
  color: (opacity = 1) => `rgba(50, 50, 50, ${opacity})`, strokeWidth: 2,
  useShadowColorFromDataset: false, decimalPlaces: 0,
  propsForDots: { r: '5', strokeWidth: '2' },
  propsForBackgroundLines: { stroke: '#efefef' }
};
const reportChartConfig = { ...chartConfig };

const styles = StyleSheet.create({
  container: { flex: 1 },
  mainBackgroundImage: { flex: 1 }, // <-- Style for ImageBackground
  scrollContainer: { padding: 20 },
  
  // --- HEADER STYLE CHANGE ---
  headerSolidBackground: { 
    backgroundColor: '#6C9754', 
    paddingBottom: 20, 
    borderBottomLeftRadius: 30, 
    borderBottomRightRadius: 30,
  },
  headerContent: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 15, 
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 50,
  },
  headerTitle: { fontSize: 22, color: '#FFF', fontFamily: 'NotoSansThai-Bold' },
  headerIcons: { flexDirection: 'row', alignItems: 'center' },
  headerButton: { padding: 5 },

  // Summary Grid
  summaryGrid: {
    flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryCard: {
    width: '48%', 
    backgroundColor: 'rgba(255, 255, 255, 0.9)', // <-- Added transparency
    borderRadius: 15,
    paddingVertical: 15, paddingHorizontal: 10, alignItems: 'center', marginBottom: 15,
    elevation: 3, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 5,
  },
  summaryValue: { fontSize: 20, color: '#333', marginTop: 8, marginBottom: 2, fontFamily: 'NotoSansThai-Bold' },
  summaryTitle: { fontSize: 13, color: 'gray', fontFamily: 'NotoSansThai-Regular' },
  
  // General Card Style
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)', // <-- Added transparency
    borderRadius: 15, padding: 20,
    marginBottom: 20, // <-- Changed from marginTop
    elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 8,
  },
  cardTitle: { fontSize: 18, color: '#333', marginBottom: 15, textAlign: 'left', fontFamily: 'NotoSansThai-Bold' },
  chartStyle: { alignSelf: 'center', marginLeft: -20 },

  // Best Selling Product
  productRow: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: '#f0f0f0',
  },
  lastProductRow: { borderBottomWidth: 0 },
  productRankContainer: {
    width: 30, height: 30, borderRadius: 15, backgroundColor: '#f0f0f0',
    justifyContent: 'center', alignItems: 'center', marginRight: 15,
  },
  productRank: { fontSize: 14, color: '#555', fontWeight: 'bold' },
  productImage: { width: 50, height: 50, borderRadius: 8 },
  productInfo: { flex: 1, marginLeft: 12 },
  productName: { fontSize: 15, color: '#333', fontFamily: 'NotoSansThai-Bold' },
  productCode: { fontSize: 12, color: 'gray', marginTop: 3, fontFamily: 'NotoSansThai-Regular' },
  
  // Legend
  legendContainer: { flexDirection: 'row', justifyContent: 'flex-start', marginTop: 15, flexWrap: 'wrap' },
  legendItem: { flexDirection: 'row', alignItems: 'center', marginRight: 15, marginBottom: 8 },
  legendColor: { width: 12, height: 12, borderRadius: 6, marginRight: 8 },
  legendText: { fontSize: 12, color: '#666', fontFamily: 'NotoSansThai-Regular' },

  // Help Center
  helpButton: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 15,
    borderTopWidth: 1, borderTopColor: '#f0f0f0',
  },
  lastHelpButton: { paddingBottom: 0, borderBottomWidth: 0 },
  helpIcon: { marginRight: 15 },
  helpText: { flex: 1, fontSize: 16, color: '#333', fontFamily: 'NotoSansThai-Regular' },
});

export default DashboardScreen;