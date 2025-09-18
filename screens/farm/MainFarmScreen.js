import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView, Dimensions, ImageBackground, TextInput, Image, Platform, StatusBar } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useFonts } from 'expo-font';

const { width, height } = Dimensions.get('window');

// --- Mock/Data & Assets ---
const profileImage = require('../../assets/images/profile_pic_placeholderFarm.png');
const newsImage = { uri: 'https://scontent.fbkk29-9.fna.fbcdn.net/v/t39.30808-6/489684008_1215930763877848_6857550271452871382_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=104&ccb=1-7&_nc_sid=833d8c&_nc_ohc=td-9Se7ewIwQ7kNvwHPK-hZ&_nc_oc=Adl5Ozqo3w4qyGv05YVnGzt_XDTWRFQMMHW1sSsE0n8hHWmapXwXOq2ndduZtYfCnK0&_nc_zt=23&_nc_ht=scontent.fbkk29-9.fna&_nc_gid=qxRrmzqvZOBfTaKbizwEpg&oh=00_AfbC-AN4JaqmRqVEGkFA4Va3jmtit6EL1bFai60FGOCK_g&oe=68C95EB5' };
const backgroundImage = require('../../assets/images/background2.png');

const MainFarmScreen = ({ navigation }) => {
  const [fontsLoaded] = useFonts({
    'NotoSansThai-Bold': require('../../assets/fonts/NotoSansThai-Bold.ttf'),
    'NotoSansThai-Regular': require('../../assets/fonts/NotoSansThai-Regular.ttf'),
  });

  if (!fontsLoaded) return null;

  // Reintroduce rich components
  const NewsCard = () => (
    <View style={styles.newsCard}>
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
        <Text style={[styles.newsDescription, styles.regularFont]}>ต้อนรับนักศึกษาชาวสวนวัวนวัตกรรมอาหารและ...</Text>
        <TouchableOpacity>
          <Text style={[styles.readMore, styles.regularFont]}>อ่านต่อ <Icon name="arrow-right-thin" size={14} /></Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const OrderCard = ({ name, phone, address }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderIconContainer}>
        <Icon name="refresh" size={24} color="#6C9754" />
      </View>
      <View style={styles.orderDetails}>
        <Text style={[styles.orderText, styles.boldFont]}>{name}, {phone}</Text>
        <Text style={[styles.orderText, styles.regularFont]}>{address}</Text>
      </View>
      <TouchableOpacity style={styles.orderAddButton}>
        <Icon name="plus" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );

  const QuickActionButton = ({ icon, label, onPress }) => (
    <TouchableOpacity style={styles.quickAction} onPress={onPress}>
      <View style={styles.quickActionIconBg}>
        <Icon name={icon} size={28} color="#6C9754" />
      </View>
      <Text style={[styles.quickActionLabel, styles.regularFont]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.flexContainer}>
      <ImageBackground source={backgroundImage} style={styles.backgroundImage} resizeMode="cover">
        <View style={styles.header}>
          <TouchableOpacity>
            <Image source={profileImage} style={styles.profileImage} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, styles.boldFont]}>หน้าหลัก</Text>
          <View style={styles.headerIcons}>
            <TouchableOpacity>
              <Icon name="bell-outline" size={28} color="#FFF" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconSpacing}>
              <Icon name="shopping-outline" size={28} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.scrollViewContent}>
          {/* Quick Actions */}
          <View style={styles.quickActionsContainer}>
            <QuickActionButton icon="clipboard-text-outline" label="จัดการคลังสินค้า" onPress={() => navigation.navigate('ManageProductScreen')} />
            <QuickActionButton icon="clipboard-list-outline" label="จัดการคำสั่งซื้อ" onPress={() => navigation.navigate('ManageOrdersScreen')} />
            <QuickActionButton icon="clipboard-plus-outline" label="คำสั่งซื้อ" onPress={() => navigation.navigate('OrdersScreen')} />
            <QuickActionButton icon="view-grid-outline" label="แดชบอร์ด" onPress={() => navigation.navigate('DashboardScreen')} />
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <View style={styles.searchInputContainer}>
              <Icon name="magnify" size={22} color="#999" style={styles.searchIcon} />
              <TextInput placeholder="ค้นหาสินค้า, คำสั่งซื้อ..." placeholderTextColor="#999" style={[styles.searchInput, styles.regularFont]} />
            </View>
            <TouchableOpacity style={styles.filterButton}>
              <Icon name="filter-variant" size={24} color="#6C9754" />
            </TouchableOpacity>
          </View>

          {/* News Section */}
          <Text style={[styles.sectionTitle, styles.boldFont]}>ข่าวสารจากฟาร์มมหาวิทยาลัย</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.newsCarousel}>
            <NewsCard />
            <NewsCard />
          </ScrollView>

          {/* Latest Orders Section */}
          <Text style={[styles.sectionTitle, styles.boldFont]}>คำสั่งซื้อล่าสุด</Text>
          <OrderCard
            name="นางสาวอลิษา วรทิพย์"
            phone="083-456-7890"
            address="หอพักสุรนิเวศ 2, มหาวิทยาลัยเทคโนโลยี, สุรนารี, เมืองนครราชสีมา, นครราชสีมา, 30000"
          />
          <OrderCard
            name="นายมนัสวินท์ วรทิพย์"
            phone="063-456-7890"
            address="หอพักสุรนิเวศ 3, มหาวิทยาลัยเทคโนโลยี, สุรนารี, เมืองนครราชสีมา, นครราชสีมา, 30000"
          />
        </ScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flexContainer: { flex: 1, backgroundColor: '#6C9754', paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  backgroundImage: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#6C9754', paddingHorizontal: 15, paddingVertical: 10 },
  profileImage: { width: 45, height: 45, borderRadius: 22.5, borderWidth: 2, borderColor: '#FFF' },
  headerTitle: { color: '#FFF', fontSize: 22 },
  headerIcons: { flexDirection: 'row' },
  iconSpacing: { marginLeft: 15 },
  scrollViewContent: { paddingBottom: 20 },
  quickActionsContainer: { flexDirection: 'row', justifyContent: 'space-around', paddingHorizontal: 10, paddingVertical: 20, backgroundColor: '#F0F4EF', paddingBottom: 40, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  quickAction: { alignItems: 'center', width: width / 4 - 10 },
  quickActionIconBg: { backgroundColor: 'white', padding: 15, borderRadius: 15, marginBottom: 8, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2 },
  quickActionLabel: { fontSize: 12, color: '#333', textAlign: 'center' },
  searchContainer: { flexDirection: 'row', marginHorizontal: 20, marginTop: -28, alignItems: 'center' },
  searchInputContainer: { flex: 1, flexDirection: 'row', backgroundColor: 'white', borderRadius: 20, alignItems: 'center', paddingHorizontal: 15, elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8 },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, height: 55, fontSize: 16 },
  filterButton: { marginLeft: 10, backgroundColor: 'white', width: 55, height: 55, borderRadius: 20, justifyContent: 'center', alignItems: 'center', elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8 },
  sectionTitle: { fontSize: 18, color: '#333', marginHorizontal: 20, marginTop: 25, marginBottom: 15 },
  // News section styles
  newsCarousel: { paddingLeft: 20, paddingRight: 10 },
  newsCard: { backgroundColor: 'white', borderRadius: 20, width: width * 0.75, marginRight: 15, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.15, shadowRadius: 3, overflow: 'hidden' },
  newsImage: { width: '100%', height: 120 },
  newsTextContainer: { padding: 15 },
  newsTitle: { fontSize: 14, color: '#333', marginBottom: 10 },
  newsDetailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  newsDetailText: { marginLeft: 8, fontSize: 12, color: '#555' },
  newsDetailHighlight: { fontSize: 12, color: '#333', marginLeft: 4 },
  newsDescription: { fontSize: 12, color: '#777', marginTop: 5, marginBottom: 10 },
  readMore: { fontSize: 13, color: '#007BFF', textAlign: 'right' },
  // Orders
  orderCard: { backgroundColor: 'white', borderRadius: 20, marginHorizontal: 20, marginBottom: 15, padding: 15, flexDirection: 'row', alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2 },
  orderIconContainer: { backgroundColor: '#E8F5E9', borderRadius: 15, padding: 12, marginRight: 15 },
  orderDetails: { flex: 1 },
  orderText: { fontSize: 13, color: '#444', flexWrap: 'wrap' },
  orderAddButton: { backgroundColor: '#6C9754', borderRadius: 15, padding: 12, marginLeft: 10 },
  // fonts
  boldFont: { fontFamily: 'NotoSansThai-Bold' },
  regularFont: { fontFamily: 'NotoSansThai-Regular' },
});

export default MainFarmScreen;
