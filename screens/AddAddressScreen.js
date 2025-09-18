import React from 'react';
import {
    SafeAreaView,
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    Image,
    Platform,
    TextInput,
    ImageBackground, // ใช้ ImageBackground สำหรับแผนที่
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';

const AddAddressScreen = () => {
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
            
            <View style={styles.headerSolidBackground}>
                <View style={styles.headerContent}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Icon name="chevron-left" size={30} color="#FFF" />
                    </TouchableOpacity>
                    <View style={styles.headerTitleContainer}>
                         <Icon name="cart-outline" size={20} color="#FFF" style={styles.headerTitleIcon} />
                        <Text style={[styles.headerTitle, styles.boldFont]} numberOfLines={1}>ตลาดมวน.เจ...มห.สุร.ประตู 4</Text>
                    </View>
                    {/* UPDATED: Removed the shopping cart icon */}
                    <View style={styles.headerIcons}>
                        <Icon name="bell-outline" size={28} color="#FFF" />
                    </View>
                </View>
            </View>
            
            <ImageBackground 
                source={require('../assets/images/Map.png')} // ใช้รูปภาพจากในโปรเจกต์
                style={styles.mapContainer}
            >
                <View style={styles.markerContainer}>
                    <Icon name="map-marker" size={40} color="#d9534f" />
                </View>

                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <Icon name="magnify" size={24} color="#888" />
                    <TextInput 
                        placeholder="จัดส่งที่ไหน"
                        style={[styles.searchInput, styles.regularFont]}
                    />
                    <TouchableOpacity>
                        <Text style={[styles.searchButtonText, styles.boldFont]}>ค้นหา</Text>
                    </TouchableOpacity>
                </View>

                {/* Floating Chat Icon */}
                 <TouchableOpacity style={styles.chatButton}>
                    <Icon name="message-text-outline" size={28} color="#fff" />
                </TouchableOpacity>

                 {/* Bottom Address Card */}
                <View style={styles.bottomCard}>
                    <View style={styles.addressInfo}>
                        <Icon name="map-marker-check" size={24} color="#6C9754" style={{marginRight: 10}}/>
                        <Text style={[styles.addressText, styles.regularFont]} numberOfLines={2}>
                            หอพักสุรนิวเวศ 2, มหาวิทยาลัยเทคโนโลยีสุรนารี, เมืองนครราชสีมา, นครราชสีมา, 30000
                        </Text>
                         <TouchableOpacity>
                            <Icon name="pencil-outline" size={24} color="#d9534f" />
                        </TouchableOpacity>
                    </View>
                    {/* UPDATED: Navigate to 'Main' screen on press */}
                    <TouchableOpacity style={styles.confirmButton} onPress={() => navigation.navigate('Main')}>
                        <Text style={[styles.confirmButtonText, styles.boldFont]}>จัดส่งสำเร็จ</Text>
                    </TouchableOpacity>
                </View>
            </ImageBackground>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#eef2f5' },
    headerSolidBackground: { backgroundColor: '#6C9754' },
    headerContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 50, paddingBottom: 15 },
    backButton: { padding: 5 },
    headerTitleContainer: { flexDirection: 'row', alignItems: 'center', flex: 1, paddingHorizontal: 10 },
    headerTitleIcon: { marginRight: 8 },
    headerTitle: { fontSize: 18, color: '#FFF', flex: 1 },
    headerIcons: { flexDirection: 'row' },
    //iconSpacing: { marginLeft: 15 },
    mapContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    markerContainer: {
        // This is just a placeholder for a marker icon on the map
    },
    searchContainer: { position: 'absolute', top: 20, left: 20, right: 20, flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 15, paddingHorizontal: 15, elevation: 4, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 5 },
    searchInput: { flex: 1, paddingVertical: 15, marginLeft: 10, fontSize: 16 },
    searchButtonText: { color: '#6C9754' },
    chatButton: { position: 'absolute', bottom: 200, right: 20, backgroundColor: '#6C9754', padding: 15, borderRadius: 30, elevation: 4 },
    bottomCard: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#fff', padding: 20, borderTopLeftRadius: 20, borderTopRightRadius: 20, elevation: 5 },
    addressInfo: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
    addressText: { flex: 1, marginRight: 10, fontSize: 14 },
    confirmButton: { backgroundColor: '#6C9754', borderRadius: 25, paddingVertical: 15, alignItems: 'center' },
    confirmButtonText: { color: '#fff', fontSize: 16 },
    boldFont: { fontFamily: 'NotoSansThai-Bold' },
    regularFont: { fontFamily: 'NotoSansThai-Regular' },
});

export default AddAddressScreen;

