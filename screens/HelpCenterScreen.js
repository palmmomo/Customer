import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Image,
  Platform, // เพิ่ม Platform
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native'; // เพิ่ม navigation
import { useFonts } from 'expo-font'; // เพิ่ม useFonts

// Component ย่อยสำหรับเมนูการ์ดแต่ละอัน
const InfoCard = ({ iconName, title, subtitle, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress}>
    <View style={styles.cardIconContainer}>
        <Icon name={iconName} size={32} color="#333" />
    </View>
    <View style={styles.cardTextContainer}>
        <Text style={[styles.cardTitle, styles.boldFont]}>{title}</Text>
        <Text style={[styles.cardSubtitle, styles.regularFont]}>{subtitle}</Text>
    </View>
    <Icon name="chevron-right" size={28} color="#ccc" />
  </TouchableOpacity>
);

const HelpCenterScreen = () => {
    const navigation = useNavigation();

    const [fontsLoaded] = useFonts({
        'NotoSansThai-Bold': require('../assets/fonts/NotoSansThai-Bold.ttf'),
        'NotoSansThai-Regular': require('../assets/fonts/NotoSansThai-Regular.ttf'),
    });

    if (!fontsLoaded) {
        return null;
    }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6C9754" />
      
      {/* UPDATED: Header to match new design */}
      <View style={styles.headerSolidBackground}>
        <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                <Icon name="chevron-left" size={30} color="#FFF" />
            </TouchableOpacity>
            <Text style={[styles.headerTitle, styles.boldFont]}>ศูนย์ช่วยเหลือ</Text>
            <View style={styles.headerIcons}>
                <Icon name="bell-outline" size={28} color="#FFF" />
                <Icon name="shopping-outline" size={28} color="#FFF" style={styles.iconSpacing} />
            </View>
        </View>
      </View>
      
      <Image
          source={require('../assets/images/background2.png')}
          style={styles.backgroundImage}
          resizeMode="cover"
      />

        <ScrollView contentContainerStyle={styles.scrollContainer}>
            {/* Greeting Card */}
            <View style={styles.greetingCard}>
                <View style={styles.greetingTextContainer}>
                    <Text style={[styles.greetingTitle, styles.boldFont]}>สวัสดี</Text>
                    <Text style={[styles.greetingSubtitle, styles.regularFont]}>เรายินดีช่วยเหลือคุณ</Text>
                </View>
                <Image 
                    source={require('../assets/images/farmer.png')} // Changed to local image
                    style={styles.farmerImage}
                />
            </View>

            {/* Menu Cards */}
            <InfoCard 
                iconName="chat-processing-outline"
                title="แชทกับเรา"
                subtitle="เพื่อรายงานปัญหาของท่าน"
                onPress={() => navigation.navigate('ChatScreen')} // ลิงก์ไปหน้าแชท
            />
             <InfoCard 
                iconName="history"
                title="เรื่องที่คุณรายงาน"
                subtitle="ตรวจสอบประวัติการรายงานที่ผ่านมา"
                // UPDATED: เพิ่มลิงก์สำหรับหน้านี้
                onPress={() => navigation.navigate('ReportHistoryScreen')} 
            />
             <InfoCard 
                iconName="help-circle-outline"
                title="คำถามที่พบบ่อยและบทความที่เกี่ยวข้อง"
                subtitle="ค้นหาเพิ่มเติมเกี่ยวกับบริการของเรา"
                // UPDATED: เพิ่มลิงก์สำหรับหน้านี้
                onPress={() => navigation.navigate('FAQScreen')}
            />
            
            {/* Footer */}
            <View style={styles.footer}>
                <Text style={[styles.footerText, styles.regularFont]}>ประกาศความเป็นส่วนตัว</Text>
                <Text style={[styles.footerVersionText, styles.regularFont]}>v8590688 (th-th)</Text>
            </View>
        </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2f5',
  },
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
  },
  headerIcons: { 
    flexDirection: 'row',
  },
  iconSpacing: { 
    marginLeft: 15,
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.1,
    zIndex: -1,
  },
  scrollContainer: {
    padding: 20,
  },
  greetingCard: {
    backgroundColor: '#f5cba7',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 3,
  },
  greetingTextContainer: {
    flex: 1,
  },
  greetingTitle: {
    fontSize: 24,
    color: '#333',
  },
  greetingSubtitle: {
    fontSize: 16,
    color: '#555',
    marginTop: 4,
  },
  farmerImage: {
    width: 100,
    height: 120,
    position: 'absolute',
    right: 10,
    bottom: -10,
    resizeMode: 'contain', // Added resizeMode for better fitting
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    elevation: 2,
  },
  cardIconContainer: {
    marginRight: 15,
  },
  cardTextContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    color: '#333',
  },
  cardSubtitle: {
    fontSize: 14,
    color: 'gray',
    marginTop: 2,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  footerText: {
    fontSize: 16,
    color: '#888',
  },
  footerVersionText: {
    fontSize: 14,
    color: '#aaa',
    marginTop: 4,
  },
  // FONT STYLES
  boldFont: { fontFamily: 'NotoSansThai-Bold' },
  regularFont: { fontFamily: 'NotoSansThai-Regular' },
});

export default HelpCenterScreen;

