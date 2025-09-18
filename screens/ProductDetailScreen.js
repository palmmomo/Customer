import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Image,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute } from '@react-navigation/native';

const ProductDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  // รับข้อมูลสินค้าที่ถูกส่งมา
  const { productDetails } = route.params || {};

  const [quantity, setQuantity] = useState(1);

  const renderStars = (rating) => {
      let stars = [];
      for(let i = 1; i <= 5; i++) {
          stars.push(<Icon key={i} name={i <= rating ? "star" : "star-outline"} size={20} color="#f5b301" />);
      }
      return stars;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6C9754" />
      
      {/* UPDATED: Header design to match ManageProductScreen */}
      <View style={styles.headerSolidBackground}>
        <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                <Icon name="chevron-left" size={30} color="#FFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>รายละเอียดสินค้า</Text>
            <View style={styles.headerIcons}>
                <Icon name="bell-outline" size={28} color="#FFF" />
                <Icon name="shopping-outline" size={28} color="#FFF" style={styles.iconSpacing} />
            </View>
        </View>
      </View>
      
      <ScrollView style={styles.scrollContainer}>
        {/* UPDATED: Changed from Carousel to a single image */}
        <View style={styles.imageContainer}>
            <Image 
                source={productDetails?.image || require('../assets/images/milk_placeholder.png')} 
                style={styles.productImage} 
            />
        </View>

        <View style={styles.infoContainer}>
            <View style={styles.titlePriceRow}>
                <View>
                    <Text style={styles.productTitle}>{productDetails?.name || 'นมโคแท้ รสจืด'}</Text>
                    <Text style={styles.pointsText}>💎 8 คะแนน</Text>
                </View>
                <View style={styles.priceContainer}>
                    <Text style={styles.currentPrice}>15.-</Text>
                    <Text style={styles.originalPrice}>19.-</Text>
                </View>
            </View>
            <View style={styles.reviewRow}>
                <Text style={styles.reviewTitle}>รีวิว (5) </Text>
                {renderStars(5)}
                <TouchableOpacity><Text style={styles.seeAllReviews}>ดูทั้งหมด →</Text></TouchableOpacity>
            </View>
            <View style={styles.quantityRow}>
                <Text style={styles.quantityLabel}>จำนวน</Text>
                <View style={styles.quantitySelector}>
                    <TouchableOpacity style={styles.quantityButton} onPress={() => setQuantity(Math.max(1, quantity - 1))}><Icon name="minus" size={20} color="#888" /></TouchableOpacity>
                    <Text style={styles.quantityText}>{quantity} ชิ้น</Text>
                    <TouchableOpacity style={styles.quantityButton} onPress={() => setQuantity(quantity + 1)}><Icon name="plus" size={20} color="#888" /></TouchableOpacity>
                </View>
                 <Text style={styles.stockText}>คลัง 52 ชิ้น</Text>
            </View>
            <View style={styles.detailsSection}>
                <Text style={styles.detailsTitle}>รายละเอียด</Text>
                <View style={styles.detailsContent}>
                  <Text style={styles.detailText}><Text style={styles.detailLabel}>ประเภทสินค้า:</Text> นมพาสเจอร์ไรส์</Text>
                  <Text style={styles.detailText}><Text style={styles.detailLabel}>แหล่งที่มา:</Text> ฟาร์มโคนม มหาวิทยาลัยเทคโนโลยีสุรนารี (มทส.)</Text>
                  <Text style={styles.detailText}><Text style={styles.detailLabel}>บรรจุภัณฑ์:</Text> ขวดพลาสติกโพลีเอทิลีน</Text>
                  <Text style={styles.detailText}><Text style={styles.detailLabel}>คุณสมบัติเด่น:</Text></Text>
                  <View style={{ paddingLeft: 10 }}><Text style={styles.detailListItem}>• ผลิตจากน้ำนมโคแท้ 100%</Text></View>
                  <Text style={styles.detailText}><Text style={styles.detailLabel}>การเก็บรักษา:</Text></Text>
                  <View style={{ paddingLeft: 10 }}><Text style={styles.detailListItem}>• ควรเก็บในตู้เย็นที่อุณหภูมิ 2-6 องศาเซลเซียส</Text></View>
                  <Text style={styles.detailText}><Text style={styles.detailLabel}>วันผลิต (MFG):</Text> 25 ธันวาคม 2025</Text>
                  <Text style={styles.detailText}><Text style={styles.detailLabel}>วันหมดอายุ (EXP):</Text> <Text style={styles.expDate}>1 มกราคม 2026 (อายุการเก็บรักษา 7 วัน)</Text></Text>
                </View>
            </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={[styles.footerButton, styles.editButton]} onPress={() => navigation.navigate('EditProductScreen', { productDetails })}>
            <Icon name="pencil-outline" size={20} color="#333" />
            <Text style={styles.editButtonText}>แก้ไขข้อมูล</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.footerButton, styles.deleteButton]}>
            <Icon name="trash-can-outline" size={20} color="#fff" />
            <Text style={styles.deleteButtonText}>ลบ</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#eef2f5' },
  // UPDATED: Header styles
  headerSolidBackground: { 
    backgroundColor: '#6C9754', 
    paddingBottom: 20, 
    borderBottomLeftRadius: 30, 
    borderBottomRightRadius: 30 
  },
  headerContent: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20, 
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 50,
  },
  backButton: { 
    padding: 5,
  },
  headerTitle: { 
    fontSize: 22, 
    color: '#FFF',
    fontFamily: 'NotoSansThai-Bold'
  },
  headerIcons: { 
    flexDirection: 'row',
  },
  iconSpacing: { 
    marginLeft: 15,
  },
  scrollContainer: { flex: 1 },
  // UPDATED: Single image container styles
  imageContainer: {
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eef2f5',
    padding: 10,
  },
  productImage: {
    width: '80%',
    height: '100%',
    resizeMode: 'contain',
  },
  infoContainer: { 
    backgroundColor: '#fff', 
    borderTopLeftRadius: 30, 
    borderTopRightRadius: 30, 
    padding: 20, 
    paddingTop: 30, 
    marginTop: -30, // Creates the overlap effect
    paddingBottom: 100 
  },
  titlePriceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  productTitle: { fontSize: 22, fontFamily: 'NotoSansThai-Bold' },
  pointsText: { fontSize: 14, color: 'gray', marginTop: 4, fontFamily: 'NotoSansThai-Regular' },
  priceContainer: { alignItems: 'flex-end' },
  currentPrice: { fontSize: 24, fontWeight: 'bold', color: '#d9534f' },
  originalPrice: { fontSize: 16, color: 'gray', textDecorationLine: 'line-through' },
  reviewRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 15, borderTopWidth: 1, borderTopColor: '#f0f0f0', paddingTop: 15 },
  reviewTitle: { fontFamily: 'NotoSansThai-Bold' },
  seeAllReviews: { color: '#007bff', marginLeft: 'auto', fontFamily: 'NotoSansThai-Regular' },
  quantityRow: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#f0f0f0', paddingTop: 15 },
  quantityLabel: { fontFamily: 'NotoSansThai-Bold' },
  quantitySelector: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 20, marginLeft: 'auto' },
  quantityButton: { padding: 8 },
  quantityText: { fontSize: 16, fontWeight: 'bold', marginHorizontal: 15 },
  stockText: { color: 'gray', marginLeft: 15, fontSize: 12 },
  detailsSection: { marginTop: 20 },
  detailsTitle: { fontSize: 18, fontFamily: 'NotoSansThai-Bold', marginBottom: 10 },
  detailsContent: { borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 16, padding: 15, backgroundColor: '#fafafa' },
  detailText: { fontSize: 14, color: '#333', lineHeight: 22, marginBottom: 5, fontFamily: 'NotoSansThai-Regular' },
  detailListItem: { fontSize: 14, color: '#333', lineHeight: 22, fontFamily: 'NotoSansThai-Regular' },
  detailLabel: { fontWeight: 'bold' },
  expDate: { color: '#d9534f' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', padding: 15, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#e0e0e0'},
  footerButton: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 15, borderRadius: 25 },
  editButton: { backgroundColor: '#ffc107', marginRight: 8 },
  editButtonText: { color: '#333', fontWeight: 'bold', marginLeft: 5, fontFamily: 'NotoSansThai-Bold' },
  deleteButton: { backgroundColor: '#d9534f', marginLeft: 8 },
  deleteButtonText: { color: '#fff', fontWeight: 'bold', marginLeft: 5, fontFamily: 'NotoSansThai-Bold' },
});

export default ProductDetailScreen;

