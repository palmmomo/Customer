import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    Image,
    Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';

const productItems = [
    { name: 'นมโค รสช็อคโกแลต', price: 30, quantity: 1, image: require('../assets/images/milk_chocolate_placeholder.png') },
    { name: 'โยเกิร์ต รสออริจินอล', price: 25, quantity: 3, image: require('../assets/images/milk_placeholder.png') },
];

const OrdersScreen = () => {
    const navigation = useNavigation();
    const [activeTab, setActiveTab] = useState('completed');

    const [fontsLoaded] = useFonts({
        'NotoSansThai-Bold': require('../assets/fonts/NotoSansThai-Bold.ttf'),
        'NotoSansThai-Regular': require('../assets/fonts/NotoSansThai-Regular.ttf'),
    });

    if (!fontsLoaded) return null;

    const subtotal = productItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFee = 0;
    const discount = -5.25;
    const total = subtotal + deliveryFee + discount;

    const Step = ({ label, isComplete }) => (
        <View style={styles.stepContainer}>
            <View style={[styles.stepIconWrapper, isComplete && styles.stepIconWrapperComplete]}><Icon name="check" size={18} color={isComplete ? '#fff' : '#a0a0a0'} /></View>
            <Text style={[styles.stepLabel, isComplete && styles.stepLabelComplete, styles.regularFont]}>{label}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#6C9754" />
            
            <View style={styles.headerSolidBackground}>
                <View style={styles.headerContent}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}><Icon name="chevron-left" size={30} color="#FFF" /></TouchableOpacity>
                    <Text style={[styles.headerTitle, styles.boldFont]}>สถานะการจัดส่ง</Text>
                    <View style={styles.headerIcons}>
                        <Icon name="bell-outline" size={28} color="#FFF" />
                        <Icon name="shopping-outline" size={28} color="#FFF" style={styles.iconSpacing} />
                    </View>
                </View>
            </View>
            
            <Image source={require('../assets/images/background2.png')} style={styles.backgroundImage} resizeMode="cover" />

            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.tabContainer}>
                    <TouchableOpacity style={styles.tabButton} onPress={() => setActiveTab('processing')}>
                        <Text style={[styles.tabText, activeTab === 'processing' ? styles.activeTabText : {}, styles.regularFont]}>กำลังส่ง</Text>
                        {activeTab === 'processing' && <View style={styles.activeTabLine} />}
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.tabButton} onPress={() => setActiveTab('completed')}>
                        <Text style={[styles.tabText, activeTab === 'completed' ? styles.activeTabText : {}, styles.boldFont]}>สำเร็จแล้ว (1)</Text>
                        {activeTab === 'completed' && <View style={styles.activeTabLine} />}
                    </TouchableOpacity>
                </View>

                <View style={styles.stepperContainer}>
                    <Step label="processing" isComplete /><View style={styles.stepLine} />
                    <Step label="picking" isComplete /><View style={styles.stepLine} />
                    <Step label="shipping" isComplete /><View style={styles.stepLine} />
                    <Step label="processing" isComplete />
                </View>

                {/* Order Details Card */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={[styles.orderId, styles.boldFont]}>Order: 2025a4</Text>
                    </View>
                    <View style={styles.infoRow}><Icon name="account-circle-outline" size={22} color="#555" /><Text style={[styles.infoText, styles.regularFont]}>คุณอลิซ วรบิล</Text></View>
                    <View style={styles.infoRow}><Icon name="home-variant-outline" size={22} color="#555" /><Text style={[styles.infoText, styles.regularFont]}>หอพักสุรนิวเวศ 2, มทส.</Text></View>
                    <View style={styles.infoRow}><Icon name="phone-outline" size={22} color="#555" /><Text style={[styles.infoText, styles.regularFont]}>063-456-7890</Text></View>
                </View>

                {/* Order Summary Card */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={[styles.cardTitle, styles.boldFont]}>สรุปรายการสินค้า</Text>
                        {/* UPDATED: Changed text and added navigation */}
                        <TouchableOpacity onPress={() => navigation.navigate('ChatScreen')}>
                            <Text style={[styles.contactLink, styles.boldFont]}>ติดต่อลูกค้า</Text>
                        </TouchableOpacity>
                    </View>
                    {productItems.map((item, index) => (
                        <View key={index} style={styles.productRow}>
                            <Image source={item.image} style={styles.productImage}/>
                            <View style={styles.productInfo}>
                                <Text style={[styles.productName, styles.regularFont]}>{item.name}</Text>
                                <Text style={[styles.productPrice, styles.regularFont]}>{item.price} บาท</Text>
                            </View>
                            <Text style={[styles.productTotal, styles.boldFont]}>รวม {item.price * item.quantity} บาท</Text>
                        </View>
                    ))}
                    <View style={styles.summaryLine} />
                    <View style={styles.totalRow}><Text style={[styles.totalLabel, styles.regularFont]}>ยอดรวมทั้งหมด</Text><Text style={[styles.grandTotalValue, styles.boldFont]}>{total.toFixed(2)} บาท</Text></View>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.orderButton} onPress={() => navigation.navigate('AddAddressScreen')}>
                    <Text style={[styles.orderButtonText, styles.boldFont]}>จัดส่ง</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#eef2f5' },
    headerSolidBackground: { backgroundColor: '#6C9754', paddingBottom: 20, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
    headerContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 50 },
    backButton: { padding: 5 },
    headerTitle: { fontSize: 22, color: '#FFF' },
    headerIcons: { flexDirection: 'row' },
    iconSpacing: { marginLeft: 15 },
    backgroundImage: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.1, zIndex: -1 },
    scrollContainer: { paddingBottom: 120, paddingTop: 10 },
    tabContainer: { flexDirection: 'row', backgroundColor: '#fff', marginHorizontal: 20, borderRadius: 15, padding: 5, elevation: 2 },
    tabButton: { flex: 1, alignItems: 'center' },
    tabText: { paddingVertical: 10, fontSize: 16, color: 'gray' },
    activeTabText: { color: '#6C9754' },
    activeTabLine: { height: 3, backgroundColor: '#6C9754', width: '60%', borderRadius: 2 },
    stepperContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, backgroundColor: '#fff', margin: 20, borderRadius: 15 },
    stepContainer: { alignItems: 'center', flex: 1},
    stepIconWrapper: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#e0e0e0', justifyContent: 'center', alignItems: 'center' },
    stepIconWrapperComplete: { backgroundColor: '#6a994e' },
    stepLabel: { marginTop: 5, fontSize: 12, color: '#a0a0a0' },
    stepLabelComplete: { color: '#333' },
    stepLine: { flex: 1, height: 2, backgroundColor: '#6a994e' },
    card: { backgroundColor: '#fff', borderRadius: 15, padding: 15, marginHorizontal: 20, marginVertical: 8, elevation: 2 },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
    orderId: { fontSize: 16 },
    infoRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
    infoText: { marginLeft: 10, color: '#555', fontSize: 14, flex: 1 },
    cardTitle: { fontSize: 16 },
    contactLink: { color: '#6C9754' },
    productRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 10 },
    productImage: { width: 50, height: 50, borderRadius: 8 },
    productInfo: { flex: 1, marginLeft: 10 },
    productName: { fontSize: 14 },
    productPrice: { fontSize: 12, color: 'gray' },
    productTotal: { fontSize: 14, color: '#d0021b' },
    summaryLine: { height: 1, backgroundColor: '#f0f0f0', marginVertical: 10 },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 3 },
    grandTotalValue: { fontSize: 16 },
    footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20 },
    orderButton: { backgroundColor: '#6C9754', padding: 15, borderRadius: 25, alignItems: 'center' },
    orderButtonText: { color: '#fff', fontSize: 18 },
    boldFont: { fontFamily: 'NotoSansThai-Bold' },
    regularFont: { fontFamily: 'NotoSansThai-Regular' },
});

export default OrdersScreen;

