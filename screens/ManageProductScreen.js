import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    SafeAreaView,
    ImageBackground,
    Image,
    Platform,
    StatusBar
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

// UPDATED: Changed back to using local images with require
const productData = [
    { id: '1', date: '2025-08-29 14:06:06', name: 'นมโคแท้ รสจืด', code: 'นมโคแท้:123456789', image: require('../assets/images/milk_placeholder.png') },
    { id: '2', date: '2025-08-29 14:06:06', name: 'นมโคแท้ รสช็อกโกแลต', code: 'นมโคแท้:123456789', image: require('../assets/images/milk_chocolate_placeholder.png') },
    { id: '3', date: '2025-08-29 14:06:06', name: 'นมสดสตอเบอร์รี่', code: 'นมสดสตอเบอร์รี่:123456789', image: require('../assets/images/milk_strawberry_placeholder.png') },
    // Add more data for scrolling if needed
];

const productListData = [
    { id: '1', name: 'นมโคแท้ รสจืด', code: 'นมโคแท้:123456789', image: require('../assets/images/milk_placeholder.png') },
    { id: '2', name: 'นมโคแท้ รสช็อกโกแลต', code: 'นมโคแท้:123456789', image: require('../assets/images/milk_chocolate_placeholder.png') },
    { id: '3', name: 'นมสดสตอเบอร์รี่', code: 'นมสดสตอเบอร์รี่:123456789', image: require('../assets/images/milk_strawberry_placeholder.png') },
];

const mainBackgroundImage = require('../assets/images/background2.png');

const ManageProductScreen = () => {
    const navigation = useNavigation();
    const [activeTab, setActiveTab] = useState('date');

    // This function handles navigation for BOTH views to the Detail Screen
    const handleProductPress = (product) => {
        navigation.navigate('ProductDetailScreen', { productDetails: product });
    };

    // Component for "วันที่รับสินค้า" tab
    // REMOVED: radio dot from the layout
    const ProductRow = ({ date, name, code, image, onPress }) => (
        <TouchableOpacity style={styles.productRow} onPress={onPress}>
            <View style={styles.columnContainer}>
                <Text style={styles.dateText}>{date}</Text>
                <Text style={styles.nameText}>{name}</Text>
                <Text style={styles.codeText}>{code}</Text>
            </View>
            <Image source={image} style={styles.productImage} />
        </TouchableOpacity>
    );

    // Component for "สินค้า" tab
    const ProductCard = ({ name, code, image, onEditPress }) => (
        <View style={styles.productCard}>
            <Image source={image} style={styles.productCardImage} />
            <View style={styles.productInfo}>
                <Text style={styles.nameText}>{name}</Text>
                <Text style={styles.codeText}>{code}</Text>
            </View>
            <TouchableOpacity style={styles.editButton} onPress={onEditPress}>
                <Icon name="pencil-outline" size={18} color="#6C9754" />
                <Text style={styles.editButtonText}>แก้ไขรายละเอียดสินค้า</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <ImageBackground source={mainBackgroundImage} style={styles.mainBackgroundImage} resizeMode="cover">
                <View style={styles.headerSolidBackground}>
                    <View style={styles.headerContent}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                            <Icon name="chevron-left" size={30} color="#FFF" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>จัดการคลังสินค้า</Text>
                        <View style={styles.headerIcons}>
                            <Icon name="bell-outline" size={28} color="#FFF" />
                            <Icon name="shopping-outline" size={28} color="#FFF" style={styles.iconSpacing} />
                        </View>
                    </View>
                    <View style={styles.tabContainer}>
                        <TouchableOpacity style={activeTab === 'date' ? styles.activeTab : styles.inactiveTab} onPress={() => setActiveTab('date')}>
                            <Text style={activeTab === 'date' ? styles.tabText : styles.tabTextInactive}>รับสินค้าเข้าคลัง</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={activeTab === 'product' ? styles.activeTab : styles.inactiveTab} onPress={() => setActiveTab('product')}>
                            <Text style={activeTab === 'product' ? styles.tabText : styles.tabTextInactive}>สินค้า</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <ScrollView contentContainerStyle={styles.scrollViewContent}>
                    {activeTab === 'date' ? (
                        productData.map((item) => <ProductRow key={item.id} {...item} onPress={() => handleProductPress(item)} />)
                    ) : (
                        productListData.map((item) => <ProductCard key={item.id} {...item} onEditPress={() => handleProductPress(item)} />)
                    )}
                </ScrollView>
            </ImageBackground>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    mainBackgroundImage: { flex: 1 },
    headerSolidBackground: { backgroundColor: '#6C9754', width: '100%', paddingBottom: 20, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
    headerContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 50, marginBottom: 20 },
    backButton: { padding: 5 },
    headerTitle: { fontSize: 22, color: '#FFF', fontFamily: 'NotoSansThai-Bold' },
    headerIcons: { flexDirection: 'row' },
    iconSpacing: { marginLeft: 15 },
    tabContainer: { flexDirection: 'row', backgroundColor: '#E6EFE4', marginHorizontal: 20, borderRadius: 15, padding: 5 },
    activeTab: { flex: 1, backgroundColor: '#6C9754', borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
    inactiveTab: { flex: 1, alignItems: 'center', paddingVertical: 12 },
    tabText: { fontSize: 16, color: 'white', fontFamily: 'NotoSansThai-Bold' },
    tabTextInactive: { fontSize: 16, color: '#6C9754', fontFamily: 'NotoSansThai-Regular' },
    scrollViewContent: { padding: 20 },
    // MODIFIED: Styles for productRow and columnContainer after removing the radio dot
    productRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.8)', borderRadius: 15, padding: 15, marginBottom: 10 },
    columnContainer: { flex: 1, marginLeft: 0 },
    dateText: { fontSize: 12, color: '#888', fontFamily: 'NotoSansThai-Regular' },
    nameText: { fontSize: 15, color: '#333', marginTop: 2, fontFamily: 'NotoSansThai-Bold' },
    codeText: { fontSize: 12, color: '#888', marginTop: 2, fontFamily: 'NotoSansThai-Regular' },
    productImage: { width: 60, height: 60, borderRadius: 10 },
    productCard: { backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: 15, padding: 15, marginBottom: 15, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
    productCardImage: { width: '100%', height: 150, borderRadius: 10, marginBottom: 10 },
    productInfo: { marginBottom: 10 },
    editButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E6EFE4', borderRadius: 20, paddingVertical: 10, borderWidth: 1, borderColor: '#6C9754' },
    editButtonText: { color: '#6C9754', fontFamily: 'NotoSansThai-Bold', fontSize: 14, marginLeft: 8 },
});

export default ManageProductScreen;