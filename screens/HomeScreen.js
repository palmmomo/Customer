import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  Image,
  TextInput,
  TouchableOpacity,
  Dimensions,
  ImageBackground
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');
// import { useFonts } from 'expo-font'; // หากใช้ Expo จัดการ Font

// --- Mock Data ---
const newsImage = { uri: 'https://scontent.fbkk29-9.fna.fbcdn.net/v/t39.30808-6/489684008_1215930763877848_6857550271452871382_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=104&ccb=1-7&_nc_sid=833d8c&_nc_ohc=td-9Se7ewIwQ7kNvwHPK-hZ&_nc_oc=Adl5Ozqo3w4qyGv05YVnGzt_XDTWRFQMMHW1sSsE0n8hHWmapXwXOq2ndduZtYfCnK0&_nc_zt=23&_nc_ht=scontent.fbkk29-9.fna&_nc_gid=qxRrmzqvZOBfTaKbizwEpg&oh=00_AfbC-AN4JaqmRqVEGkFA4Va3jmtit6EL1bFai60FGOCK_g&oe=68C95EB5' };

// --- ข้อมูลสินค้าและหมวดหมู่ ---
const categories = [
  { id: '1', name: 'ผักและผลไม้', image: require('../assets/images/main/หมวดหมู่สินค้า/1.png') },
  { id: '2', name: 'เนื้อสัตว์', image: require('../assets/images/main/หมวดหมู่สินค้า/2.png') },
  { id: '3', name: 'เบเกอรี่', image: require('../assets/images/main/หมวดหมู่สินค้า/3.png') },
  { id: '4', name: 'อาหารแปรรูป', image: require('../assets/images/main/หมวดหมู่สินค้า/4.png') },
  { id: '5', name: 'นม', image: require('../assets/images/main/หมวดหมู่สินค้า/5.png') },
];

const recommendedProducts = [
  { 
    id: '1', 
    name: 'นมโคแท้รสช้อคโกแลต', 
    price: '15', 
    rating: 5, 
    image: require('../assets/images/main/แนะนำสำหรับคุณ/milkChoc.png'),
    discount: 'ลดราคา'
  },
  { 
    id: '2', 
    name: 'น้ำเปล่า', 
    price: '75', 
    rating: 5, 
    image: require('../assets/images/main/แนะนำสำหรับคุณ/water.png.png'),
    discount: 'ลดราคา'
  },
  { 
    id: '3', 
    name: 'ไข่ไก่สด', 
    price: '40', 
    rating: 4, 
    image: require('../assets/images/main/แนะนำสำหรับคุณ/egg.png'),
    discount: 'ลดราคา'
  },
];

const bestSellingProducts = [
  { 
    id: '1', 
    name: 'นมพาสเจอร์ไรส์รสจืด', 
    price: '15', 
    rating: 5, 
    image: require('../assets/images/main/แนะนำสำหรับคุณ/milkChoc.png'),
    reviews: '1.2k'
  },
  { 
    id: '2', 
    name: 'น้ำเปล่า', 
    price: '75', 
    rating: 5, 
    image: require('../assets/images/main/แนะนำสำหรับคุณ/water.png.png'),
    reviews: '856'
  },
  { 
    id: '3', 
    name: 'ไข่ไก่สด', 
    price: '40', 
    rating: 5, 
    image: require('../assets/images/main/แนะนำสำหรับคุณ/egg.png'),
    reviews: '642'
  },
];

const dailyMenus = [
  { id: '1', name: 'สลัด', image: require('../assets/images/main/เมนูแนะนำ/สลัด.png') },
  { id: '2', name: 'ทาร์ตไข่', image: require('../assets/images/main/เมนูแนะนำ/ทาร์ตไข่.png') },
  { id: '3', name: 'ส้มตำ', image: require('../assets/images/main/เมนูแนะนำ/ส้มตำ.png') },
];

export default function HomeScreen() {
  const [currentPage, setCurrentPage] = useState(0);
  const [currentPage2, setCurrentPage2] = useState(0);

  const handleScroll = (event) => {
    const slideSize = Dimensions.get('window').width - 32;
    const index = event.nativeEvent.contentOffset.x / slideSize;
    const roundIndex = Math.round(index);
    setCurrentPage(roundIndex);
  };

  const handleScroll2 = (event) => {
    const slideSize = Dimensions.get('window').width - 32;
    const index = event.nativeEvent.contentOffset.x / slideSize;
    const roundIndex = Math.round(index);
    setCurrentPage2(roundIndex);
  };

  const renderRecommendedCard = (product) => (
    <TouchableOpacity key={product.id} style={styles.recommendedCard}>
      <View style={styles.recommendedImageContainer}>
        <Image source={product.image} style={styles.recommendedImage} resizeMode="contain" />
      </View>
      <Text style={styles.recommendedName}>{product.name}</Text>
      <View style={styles.recommendedFooter}>
        <Text style={styles.recommendedPrice}>฿{product.price}.-</Text>
      </View>
      <View style={styles.recommendedRating}>
        <View style={styles.starsContainer}>
          {[...Array(product.rating)].map((_, i) => (
            <Icon key={i} name="star" size={12} color="#FFC107" />
          ))}
        </View>
        <TouchableOpacity style={styles.addButton}>
          <Icon name="cart-outline" size={16} color="#2196F3" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  // --- ฟังก์ชันสำหรับสร้างการ์ดสินค้าขายดี ---
  const renderBestSellingCard = (product) => (
    <TouchableOpacity key={product.id} style={styles.recommendedCard}>
      <View style={styles.recommendedImageContainer}>
        <Image source={product.image} style={styles.recommendedImage} resizeMode="contain" />
      </View>
      <Text style={styles.recommendedName}>{product.name}</Text>
      <View style={styles.recommendedFooter}>
        <Text style={styles.recommendedPrice}>฿{product.price}.-</Text>
      </View>
      <View style={styles.recommendedRating}>
        <View style={styles.starsContainer}>
          {[...Array(product.rating)].map((_, i) => (
            <Icon key={i} name="star" size={12} color="#FFC107" />
          ))}
        </View>
        <TouchableOpacity style={styles.addButton}>
          <Icon name="cart-outline" size={16} color="#2196F3" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  // --- ฟังก์ชันสำหรับสร้างการ์ดข่าวสาร ---
  const NewsCard = () => (
    <TouchableOpacity style={styles.newsCard}>
      <Image source={newsImage} style={styles.newsImage} />
      <View style={styles.newsTextContainer}>
        <Text style={[styles.newsTitle, styles.boldFont]}>
          งานส่งเสริมธุรกิจและตลาด โต้ดำเนินการกิจกรรม มทส ฟาร์มต้องเที่ยว
        </Text>
        <View style={styles.newsDetailRow}>
          <Icon name="calendar-month" size={16} color="#888" />
          <Text style={[styles.newsDetailText, styles.regularFont]}>วันจันทร์ที่ 12</Text>
          <Text style={[styles.newsDetailHighlight, styles.regularFont]}>กรกฎาคม</Text>
        </View>
        <View style={styles.newsDetailRow}>
          <Icon name="clock-outline" size={16} color="#888" />
          <Text style={[styles.newsDetailText, styles.regularFont]}>เวลา</Text>
          <Text style={[styles.newsDetailHighlight, styles.regularFont]}>- 13.00น. - 16.00น.</Text>
        </View>
        <Text style={[styles.newsDescription, styles.regularFont]}>
          ต้อนรับนักศึกษาชาวสวนวัวนวัตกรรมอาหารและ...
        </Text>
        <TouchableOpacity>
          <Text style={[styles.readMore, styles.regularFont]}>อ่านต่อ <Icon name="arrow-right-thin" size={14} /></Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <ImageBackground 
      source={require('../assets/images/main/background2.png')} 
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      {/* Green top background overlay */}
      <View style={styles.topGreenOverlay} />
      
      <SafeAreaView style={styles.safeArea}>
        <ScrollView 
          style={styles.container} 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }} // เพิ่มพื้นที่ด้านล่างสุด
        >

        {/* === ส่วน Header และ Greeting === */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <Image 
              source={require('../assets/images/profile_pic_placeholder.png')} 
              style={styles.profileImage} 
            />
            <View style={styles.userDetails}>
              <Text style={styles.greetingText}>Hi, อลิซ...</Text>
              <View style={styles.location}>
                <Icon name="map-marker-outline" size={18} color="#888" />
                <Text style={styles.locationText}>Suranaree</Text>
              </View>
            </View>
          </View>
          <View style={styles.headerRight}>
              <Image 
                source={require('../assets/images/main/PointsMainScreen.png')} 
                style={styles.pointsIcon} 
              />
          </View>
        </View>

        {/* === ส่วน Search Bar === */}
        <View style={styles.searchRowContainer}>
          <View style={styles.searchInputBox}>
            <Icon name="magnify" size={20} color="#888" style={styles.searchIcon} />
            <TextInput 
              placeholder="ค้นหาสินค้า"
              style={styles.searchInput}
              placeholderTextColor="#999"
            />
          </View>
          <TouchableOpacity style={styles.filterBox}>
            <Icon name="tune" size={24} color="#000" />
          </TouchableOpacity>
        </View>

        {/* === ส่วน Banner โปรโมชั่น 1 === */}
        <View style={styles.sectionContainer}>
           <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>มื้อนี้กินไรดี by Farm Mart SUT</Text>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>ดูตอนนี้ &gt;</Text>
              </TouchableOpacity>
            </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={styles.imageCarousel}
            pagingEnabled={true}
            onScroll={handleScroll}
            scrollEventThrottle={16}
          >
            <Image 
              source={require('../assets/images/main/wheeling.png')} 
              style={styles.carouselImage} 
              resizeMode="cover"
            />
            <Image 
              source={require('../assets/images/main/background2.png')} 
              style={styles.carouselImage} 
              resizeMode="cover"
            />
            <Image 
              source={require('../assets/images/main/voucher.png')} 
              style={styles.carouselImage} 
              resizeMode="cover"
            />
          </ScrollView>
          <View style={styles.pageIndicatorContainer}>
            {[0, 1, 2].map((index) => (
              <View
                key={index}
                style={[
                  styles.pageIndicator,
                  currentPage === index && styles.activePageIndicator,
                ]}
              />
            ))}
          </View>
        </View>

        {/* === ส่วน Banner โปรโมชั่น 2 (Gift Voucher) === */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>โปรโมชั่นสำหรับคุณ</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>ดูทั้งหมด &gt;</Text>
            </TouchableOpacity>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={styles.imageCarousel}
            pagingEnabled={true}
            onScroll={handleScroll2}
            scrollEventThrottle={16}
          >
            <Image 
              source={require('../assets/images/main/voucher.png')} 
              style={styles.carouselImage} 
              resizeMode="cover"
            />
            <Image 
              source={require('../assets/images/main/voucher.png')} 
              style={styles.carouselImage} 
              resizeMode="cover"
            />
            <Image 
              source={require('../assets/images/main/voucher.png')} 
              style={styles.carouselImage} 
              resizeMode="cover"
            />
          </ScrollView>
          <View style={styles.pageIndicatorContainer}>
            {[0, 1, 2].map((index) => (
              <View
                key={index}
                style={[
                  styles.pageIndicator,
                  currentPage2 === index && styles.activePageIndicator,
                ]}
              />
            ))}
          </View>
        </View>
        
        {/* === ส่วนหมวดหมู่สินค้า === */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>หมวดหมู่สินค้า</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>ดูทั้งหมด &gt;</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
            {categories.map((category) => (
              <Image 
                key={category.id}
                source={category.image} 
                style={styles.categoryImageOnly} 
                resizeMode="contain" 
              />
            ))}
          </ScrollView>
        </View>

        {/* === ส่วนสินค้าแนะนำสำหรับคุณ === */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>แนะนำสำหรับคุณ 🔥</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>ดูทั้งหมด &gt;</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.productsScroll}>
            {recommendedProducts.map(renderRecommendedCard)}
          </ScrollView>
        </View>

        {/* === ส่วนสินค้าขายดี === */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>สินค้า Flash Sale 🔥</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>ดูทั้งหมด &gt;</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.productsScroll}>
            {bestSellingProducts.map(renderBestSellingCard)}
          </ScrollView>
        </View>
        
        {/* === ส่วนเมนูแนะนำประจำวัน === */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>เมนูแนะนำประจำวันสำหรับคุณ</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>ดูทั้งหมด &gt;</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.menuScroll}>
            {dailyMenus.map((menu) => (
              <TouchableOpacity key={menu.id} style={styles.menuItem}>
                <Image source={menu.image} style={styles.menuImage} resizeMode="contain" />
                <Text style={styles.menuText}>{menu.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        
        {/* === ส่วนข่าวสาร === */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>ข่าวสารจากฟาร์มมหาวิทยาลัย</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>ดูทั้งหมด &gt;</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.newsCarousel}>
            <NewsCard />
            <NewsCard />
          </ScrollView>
        </View>

      </ScrollView>

      {/* === Top Bar === */}
      <View style={styles.topBar}>
        <Text style={styles.topBarTitle}>หน้าหลัก</Text>
        <View style={styles.topBarIcons}>
          <TouchableOpacity style={styles.topBarIcon}>
            <Icon name="bell-outline" size={22} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.topBarIcon}>
            <Icon name="cart-outline" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

    </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  // === Layout ===
  backgroundImage: {
    flex: 1,
  },
  topGreenOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 70, // Reduced height to be less prominent
    backgroundColor: '#6C9754', // เปลี่ยนสีเป็น #6C9754
    zIndex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionContainer: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  seeAllText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },

  // === Top Bar ===
  topBar: {
    position: 'absolute',
    top: 20, // Reduced from 50 to align with smaller green overlay
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 44,
    backgroundColor: 'transparent',
    zIndex: 1000,
  },
  topBarTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    flex: 1,
    textAlign: 'center',
  },
  topBarIcons: {
    flexDirection: 'row',
    position: 'absolute',
    right: 16,
  },
  topBarIcon: {
    marginLeft: 16,
  },

  // === Header & Greeting ===
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 80, // Reduced from 110 to align with smaller green overlay
    marginBottom: 20,
    paddingHorizontal: 4,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
    borderWidth: 3,
    borderColor: '#fff',
  },
  userDetails: {
    flex: 1,
  },
  greetingText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    marginBottom: 4,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 16,
    color: '#666',
    marginLeft: 6,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heartButton: {
    marginRight: 12,
  },
  pointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
  },
  pointsIcon: {
    width: 120,
    height: 60,
    marginRight: 6,
  },
  pointsText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
  },

  // === Search Bar ===
  searchRowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  searchInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 16,
    height: 48,
    flex: 1,
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  filterBox: {
    backgroundColor: '#fff',
    borderRadius: 8,
    width: 60,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  // === Promo Banners ===
  promoBannerLarge: {
    height: 140,
    backgroundColor: '#4CAF50',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    overflow: 'hidden',
  },
  imageCarousel: {
    height: 200,
  },
  carouselImage: {
    width: Dimensions.get('window').width - 32, // Full width minus padding
    height: 200,
    borderRadius: 16,
    marginRight: 12,
  },
  pageIndicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  pageIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ddd',
    marginHorizontal: 4,
  },
  activePageIndicator: {
    backgroundColor: '#666',
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  wheelImage: {
    width: 80,
    height: 80,
    marginRight: 16,
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 12,
  },
  spinButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  spinButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4CAF50',
  },
  promoBannerSmall: {
    width: Dimensions.get('window').width - 32,
    height: 100,
    backgroundColor: '#FFF3E0',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    overflow: 'hidden',
    marginRight: 12,
  },
  voucherImage: {
    width: 60,
    height: 60,
    marginRight: 12,
  },
  voucherContent: {
    flex: 1,
  },
  voucherTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF6B35',
    lineHeight: 18,
  },
  voucherSubtitle: {
    fontSize: 10,
    color: '#666',
    marginTop: 4,
    marginBottom: 8,
  },
  claimButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  claimButtonText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#fff',
  },

  // === Categories ===
  categoriesScroll: {
    paddingLeft: 4,
  },
  categoriesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 16,
    width: 70,
  },
  categoryIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryImage: {
    width: 32,
    height: 32,
  },
  categoryImageOnly: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginRight: 8,
  },
  categoryText: {
    fontSize: 11,
    color: '#333',
    textAlign: 'center',
    fontWeight: '500',
  },

  // === Product Cards ===
  productsScroll: {
    paddingLeft: 4,
  },
  recommendedCard: {
    width: 140,
    marginRight: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  recommendedImageContainer: {
    width: '100%',
    height: 120,
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
    marginBottom: 6,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  recommendedImage: {
    width: 100,
    height: 100,
  },
  discountBadge: {
    position: 'absolute',
    top: 4,
    left: 4,
    backgroundColor: '#FF6B35',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  discountText: {
    fontSize: 8,
    color: '#fff',
    fontWeight: '600',
  },
  recommendedName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
    marginBottom: 4,
    height: 32,
  },
  recommendedFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginBottom: 4,
  },
  recommendedRating: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  starsContainer: {
    flexDirection: 'row',
    marginRight: 8,
  },
  addButton: {
    backgroundColor: '#E8F5E9',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bestSellingContainer: {
    gap: 12,
  },
  bestSellingCard: {
    width: 160,
    marginRight: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  bestSellingImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginBottom: 8,
  },
  bestSellingInfo: {
    flex: 1,
  },
  bestSellingName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 6,
  },
  bestSellingRating: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  bestSellingPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4CAF50',
    marginBottom: 8,
  },
  bestSellingAddButton: {
    backgroundColor: '#E8F5E9',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // === Menu Recommendation ===
  menuScroll: {
    paddingLeft: 4,
  },
  menuItem: {
    alignItems: 'center',
    marginRight: 20,
    width: 110,
  },
  menuImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 8,
  },
  menuText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
  },
  
  // === News Carousel ===
  newsCarousel: {
    paddingLeft: 20,
    paddingRight: 10,
  },
  newsCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    width: width * 0.75,
    marginRight: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    overflow: 'hidden',
  },
  newsImage: {
    width: '100%',
    height: 120,
  },
  newsTextContainer: {
    padding: 15,
  },
  newsTitle: {
    fontSize: 14,
    color: '#333',
    marginBottom: 10,
  },
  newsDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  newsDetailText: {
    marginLeft: 8,
    fontSize: 12,
    color: '#555',
  },
  newsDetailHighlight: {
    fontSize: 12,
    color: '#333',
    marginLeft: 4,
  },
  newsDescription: {
    fontSize: 12,
    color: '#777',
    marginTop: 5,
    marginBottom: 10,
  },
  readMore: {
    fontSize: 13,
    color: '#007BFF',
    textAlign: 'right'
  },
  boldFont: {
    fontFamily: 'NotoSansThai-Bold',
  },
  regularFont: {
    fontFamily: 'NotoSansThai-Regular',
  },
});