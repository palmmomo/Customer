import React from 'react';
import {
    SafeAreaView,
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    Platform,
    Image // เพิ่ม Image
} from 'react-native';
// เปลี่ยนไปใช้ MaterialCommunityIcons เพื่อให้ไอคอนเหมือนกันทุกหน้า
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font'; // เพิ่ม useFonts

// ข้อมูลตัวอย่างสำหรับแสดงในรายการ
const DUMMY_ORDERS = [
    { id: '1', productName: 'นมสดสตรอเบอร์รี่', productCode: 'mk123456789', quantity: 200, date: '2025-08-29 14:06:06' },
    { id: '2', productName: 'นมโคแท้ รสช็อกโกแลต', productCode: 'mk987654321', quantity: 150, date: '2025-08-29 12:30:15' },
     { id: '3', productName: 'นมสดสตรอเบอร์รี่', productCode: 'mk123456789', quantity: 200, date: '2025-08-29 14:06:06' },
    { id: '4', productName: 'นมโคแท้ รสช็อกโกแลต', productCode: 'mk987654321', quantity: 150, date: '2025-08-29 12:30:15' },
    // ... add more dummy orders if needed
];

// คอมโพเนนต์สำหรับแสดงรายการคำสั่งซื้อแต่ละรายการ
const OrderItem = ({ item }) => (
    <View style={styles.card}>
        <View style={styles.cardRow}>
            <Text style={[styles.cardCell, styles.productName, styles.boldFont]}>{item.productName}</Text>
            <Text style={[styles.cardCell, styles.regularFont]}>รหัสสินค้า:{item.productCode}</Text>
            <Text style={[styles.cardCell, styles.regularFont]}>{item.quantity}</Text>
            <Text style={[styles.cardCell, styles.regularFont]}>{item.date}</Text>
        </View>
        <View style={styles.actionsRow}>
            <TouchableOpacity style={[styles.button, styles.editButton]}>
                <Icon name="pencil" size={16} color="#000" />
                <Text style={[styles.buttonText, styles.boldFont]}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.reportButton]}>
                <Icon name="alert-circle-outline" size={16} color="#fff" />
                <Text style={[styles.buttonText, { color: '#fff' }, styles.boldFont]}>Report</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.deleteButton]}>
                <Icon name="trash-can-outline" size={16} color="#fff" />
                <Text style={[styles.buttonText, { color: '#fff' }, styles.boldFont]}>Delete</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.approveButton}>
                <Text style={[styles.approveButtonText, styles.boldFont]}>Approve</Text>
            </TouchableOpacity>
        </View>
    </View>
);

const ManageOrdersScreen = () => {
    const navigation = useNavigation();

    // โหลดฟอนต์
    const [fontsLoaded] = useFonts({
        'NotoSansThai-Bold': require('../assets/fonts/NotoSansThai-Bold.ttf'),
        'NotoSansThai-Regular': require('../assets/fonts/NotoSansThai-Regular.ttf'),
    });

    if (!fontsLoaded) {
        return null; // หรือแสดง Loading Spinner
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
                    <Text style={[styles.headerTitle, styles.boldFont]}>จัดการคำสั่งซื้อ</Text>
                    <View style={styles.headerIcons}>
                        <Icon name="bell-outline" size={28} color="#FFF" />
                        <Icon name="shopping-outline" size={28} color="#FFF" style={styles.iconSpacing} />
                    </View>
                </View>
            </View>

            {/* เพิ่ม ImageBackground ที่นี่ */}
            <Image
                source={require('../assets/images/background2.png')}
                style={styles.backgroundImage}
                resizeMode="cover"
            />
            
            <View style={styles.contentWrapper}>
                {/* Table Header */}
                <View style={styles.tableHeader}>
                    <Text style={[styles.tableHeaderText, styles.boldFont]}>สินค้า</Text>
                    <Text style={[styles.tableHeaderText, styles.boldFont]}>รหัสสินค้า</Text>
                    <Text style={[styles.tableHeaderText, styles.boldFont]}>จำนวน</Text>
                    <Text style={[styles.tableHeaderText, styles.boldFont]}>วันที่รับสินค้า</Text>
                </View>

                {/* Order List */}
                <FlatList
                    data={DUMMY_ORDERS}
                    renderItem={({ item }) => <OrderItem item={item} />}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.listContainer}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#eef2f5', // เปลี่ยนสีพื้นหลังหลัก
    },
    // UPDATED: Header styles to match ManageProductScreen
    headerSolidBackground: {
        backgroundColor: '#6C9754',
        paddingBottom: 20,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        elevation: 4,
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
        zIndex: -1, // ให้พื้นหลังอยู่ด้านหลังสุด
    },
    contentWrapper: {
        flex: 1,
    },
    tableHeader: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingHorizontal: 10,
        paddingVertical: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        margin: 10,
        borderRadius: 15,
    },
    tableHeaderText: {
        flex: 1,
        textAlign: 'center',
        color: '#333',
        fontSize: 14,
    },
    listContainer: {
        paddingHorizontal: 10,
        paddingBottom: 10,
    },
    card: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderRadius: 15,
        padding: 15,
        marginBottom: 10,
        elevation: 2,
    },
    cardRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        marginBottom: 15,
    },
    cardCell: {
        flex: 1,
        textAlign: 'center',
        fontSize: 12,
        color: '#555',
    },
    productName: {
        color: '#000',
    },
    actionsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    buttonText: {
        marginLeft: 5,
        fontSize: 12,
    },
    editButton: { backgroundColor: '#ffc107' },
    reportButton: { backgroundColor: '#4285f4' },
    deleteButton: { backgroundColor: '#ea4335' },
    approveButton: { paddingHorizontal: 15, paddingVertical: 6 },
    approveButtonText: { color: '#28a745', fontSize: 14 },
    // FONT STYLES
    boldFont: {
        fontFamily: 'NotoSansThai-Bold',
    },
    regularFont: {
        fontFamily: 'NotoSansThai-Regular',
    },
});

export default ManageOrdersScreen;
