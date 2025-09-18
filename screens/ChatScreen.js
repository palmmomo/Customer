import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  TextInput,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';

// ข้อมูลตัวอย่างสำหรับแสดงในห้องแชท (จำลองจากรูปภาพ)
const DUMMY_MESSAGES = [
  {
    id: '6',
    user: 'agent',
    text: 'สวัสดีครับ....',
    avatar: require('../assets/images/profile_pic_placeholderFarm.png'),
  },
  {
    id: '5',
    user: 'customer',
    text: 'แชทกับเจ้าหน้าที่ของร้านค้า',
    avatar: require('../assets/images/profile_pic_placeholder.png'),
  },
  {
    id: '4',
    user: 'customer',
    type: 'product_query',
    text: 'คุณกำลังสอบถามเกี่ยวกับสินค้าชิ้นนี้อยู่',
    productImage: require('../assets/images/milk_strawberry_placeholder.png'),
    avatar: require('../assets/images/profile_pic_placeholder.png'),
  },
  {
    id: '3',
    user: 'agent',
    type: 'quick_reply',
    text: 'สวัสดี คุณมีอะไรให้ช่วยหรือไม่?',
    options: ['วันที่ผลิต วันหมดอายุ', 'คำถามทั่วไป', 'คำถามเกี่ยวกับคำสั่งซื้อ', 'แชทกับเจ้าหน้าที่ของร้านค้า'],
    avatar: require('../assets/images/profile_pic_placeholderFarm.png'),
  },
  {
    id: '2',
    type: 'timestamp',
    text: '07 ส.ค. 2025',
  },
].reverse(); // Reverse for FlatList inverted prop

const ChatScreen = () => {
    const navigation = useNavigation();
    const [messages, setMessages] = useState(DUMMY_MESSAGES);
    const [inputText, setInputText] = useState('');

    const [fontsLoaded] = useFonts({
        'NotoSansThai-Bold': require('../assets/fonts/NotoSansThai-Bold.ttf'),
        'NotoSansThai-Regular': require('../assets/fonts/NotoSansThai-Regular.ttf'),
    });

    if (!fontsLoaded) return null;

  const renderMessageItem = ({ item }) => {
    const isMyMessage = item.user === 'agent';

    if (item.type === 'timestamp') {
      return <Text style={[styles.timestamp, styles.regularFont]}>{item.text}</Text>;
    }
    
    if (item.type === 'quick_reply') {
        return (
            <View style={styles.myMessageRow}>
                <View style={[styles.bubble, styles.myBubble]}>
                    <Text style={[styles.messageText, styles.regularFont]}>{item.text}</Text>
                    <View style={styles.optionsContainer}>
                        {item.options.map((option, index) => (
                            <TouchableOpacity key={index} style={styles.optionButton}>
                                <Text style={[styles.optionText, styles.regularFont]}>{option}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
                <Image source={item.avatar} style={styles.avatar} />
            </View>
        );
    }
    
    if (item.type === 'product_query') {
        return (
             <View style={styles.theirMessageRow}>
                <Image source={item.avatar} style={styles.avatar} />
                <View style={[styles.bubble, styles.theirBubble]}>
                    <View style={styles.productQueryContainer}>
                        <Image source={item.productImage} style={styles.productImage} />
                        <Text style={[styles.messageText, styles.regularFont]}>{item.text}</Text>
                    </View>
                </View>
            </View>
        )
    }

    return (
      <View style={isMyMessage ? styles.myMessageRow : styles.theirMessageRow}>
        {!isMyMessage && <Image source={item.avatar} style={styles.avatar} />}
        <View style={[styles.bubble, isMyMessage ? styles.myBubble : styles.theirBubble]}>
          <Text style={[styles.messageText, styles.regularFont]}>{item.text}</Text>
        </View>
        {isMyMessage && <Image source={item.avatar} style={styles.avatar} />}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6C9754" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        
        {/* UPDATED: Header to match new design */}
        <View style={styles.headerSolidBackground}>
            <View style={styles.headerContent}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Icon name="chevron-left" size={30} color="#FFF" />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, styles.boldFont]}>แชท</Text>
                <View style={styles.headerIcons}>
                    <TouchableOpacity>
                        <Icon name="phone-outline" size={28} color="#FFF" />
                    </TouchableOpacity>
                    {/* UPDATED: Added navigation to HelpCenterScreen */}
                    <TouchableOpacity onPress={() => navigation.navigate('HelpCenterScreen')} style={styles.iconSpacing}>
                        <Icon name="dots-vertical" size={28} color="#FFF" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>

        <ImageBackground source={require('../assets/images/background2.png')} style={styles.chatBackground}>
            <FlatList
                data={messages}
                renderItem={renderMessageItem}
                keyExtractor={(item) => item.id}
                inverted
                contentContainerStyle={{ padding: 10 }}
            />
        </ImageBackground>

        {/* Input Toolbar */}
        <View style={styles.inputToolbar}>
          <TextInput
            style={[styles.textInput, styles.regularFont]}
            value={inputText}
            onChangeText={setInputText}
            placeholder="คุณต้องการสอบถาม?"
            placeholderTextColor="#999"
          />
          <TouchableOpacity style={styles.sendButton}>
            <Text style={[styles.sendButtonText, styles.boldFont]}>ส่ง</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  // UPDATED: Header styles to match new design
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
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 50,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: { color: '#fff', fontSize: 22 },
  headerIcons: { flexDirection: 'row' },
  iconSpacing: {
    marginLeft: 15,
  },
  //contactBar: { backgroundColor: '#fff', padding: 12, borderBottomWidth: 1, borderBottomColor: '#f0f0f0', alignItems: 'center' },
  //contactText: { fontSize: 16 },
  chatBackground: { flex: 1 },
  timestamp: { textAlign: 'center', color: '#888', marginVertical: 10, fontSize: 12 },
  theirMessageRow: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 10, alignSelf: 'flex-start' },
  myMessageRow: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 10, alignSelf: 'flex-end' },
  avatar: { width: 40, height: 40, borderRadius: 20, marginHorizontal: 8 },
  bubble: { maxWidth: '75%', padding: 12, borderRadius: 18, elevation: 1 },
  theirBubble: { backgroundColor: '#fff', borderBottomLeftRadius: 4 },
  myBubble: { backgroundColor: '#dcf8c6', borderBottomRightRadius: 4 },
  messageText: { fontSize: 16, color: '#333' },
  optionsContainer: { borderTopWidth: 1, borderTopColor: '#e0e0e0', marginTop: 10, paddingTop: 5 },
  optionButton: { paddingVertical: 8 },
  optionText: { color: '#007bff', fontSize: 16 },
  productQueryContainer: { flexDirection: 'row', alignItems: 'center' },
  productImage: { width: 40, height: 40, borderRadius: 8, marginRight: 10 },
  inputToolbar: { flexDirection: 'row', alignItems: 'center', padding: 8, borderTopWidth: 1, borderTopColor: '#e0e0e0', backgroundColor: '#fff' },
  textInput: { flex: 1, backgroundColor: '#f0f2f5', borderRadius: 20, paddingHorizontal: 15, paddingVertical: 10, fontSize: 16, marginRight: 8 },
  sendButton: { backgroundColor: '#6C9754', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20 },
  sendButtonText: { color: '#fff', fontSize: 16 },
  boldFont: { fontFamily: 'NotoSansThai-Bold' },
  regularFont: { fontFamily: 'NotoSansThai-Regular' },
});

export default ChatScreen;

