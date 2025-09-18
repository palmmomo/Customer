import 'react-native-gesture-handler';
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Font from 'expo-font';
import { Text, View } from 'react-native';

// Import your screen components
import WelcomeScreen from './screens/onboarding/WelcomeScreen.js'; 
import UserSelectionScreen from './screens/onboarding/UserSelectionScreen.js';
import LoginScreen from './screens/LoginScreen.js';
import RegisterScreen from './screens/RegisterScreen.js';
import ProfileScreen from './screens/ProfileScreen.js';
import AddressScreen from './screens/AddressScreen.js';
import ConsentScreen from './screens/ConsentScreen.js';
import LoginFarmScreen from './screens/farm/LoginFarmScreen.js'; 
import ProfileFarmScreen from './screens/farm/ProfileFarmScreen.js';
import ConsentFarmScreen from './screens/farm/ConsentFarmScreen.js';
import MainFarmScreen from './screens/farm/MainFarmScreen.js';
import ManageProductScreen from './screens/ManageProductScreen.js';
import ManageOrdersScreen from './screens/ManageOrdersScreen.js';
import OrdersScreen from './screens/OrdersScreen.js';
import DashboardScreen from './screens/DashboardScreen.js';
import EditProductScreen from './screens/EditProductScreen.js';
import ProductDetailScreen from './screens/ProductDetailScreen.js';
import AddAddressScreen from './screens/AddAddressScreen.js';
import ChatScreen from './screens/ChatScreen.js';
import HelpCenterScreen from './screens/HelpCenterScreen.js';
import MainTabs from './navigation/MainTabs';







const Stack = createNativeStackNavigator();

export default function App() {
  const [fontsLoaded] = Font.useFonts({
    'NotoSansThai-Regular': require('./assets/fonts/NotoSansThai-Regular.ttf'),
    'NotoSansThai-Bold': require('./assets/fonts/NotoSansThai-Bold.ttf'), 
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="UserSelectionScreen" component={UserSelectionScreen} /> 
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Consent" component={ConsentScreen} />
        <Stack.Screen name="AddressScreen" component={AddressScreen} /> 
        <Stack.Screen name="ProfileScreen" component={ProfileScreen} /> 
        <Stack.Screen name="LoginFarmScreen"component={LoginFarmScreen}/> 
        <Stack.Screen name="ProfileFarmScreen" component={ProfileFarmScreen}/> 
        <Stack.Screen name="ConsentFarmScreen" component={ConsentFarmScreen}/>
        <Stack.Screen name="MainFarmScreen" component={MainFarmScreen}/> 
        <Stack.Screen name="ManageProductScreen" component={ManageProductScreen}/>
            <Stack.Screen name="ManageOrdersScreen" component={ManageOrdersScreen} />
            <Stack.Screen name="OrdersScreen" component={OrdersScreen} />
            <Stack.Screen name="DashboardScreen" component={DashboardScreen} />
            <Stack.Screen name="EditProductScreen" component={EditProductScreen} />
            <Stack.Screen name="ProductDetailScreen" component={ProductDetailScreen} />
            <Stack.Screen name="AddAddressScreen" component={AddAddressScreen} />
            <Stack.Screen name="ChatScreen" component={ChatScreen} />
            <Stack.Screen name="HelpCenterScreen" component={HelpCenterScreen} />
            <Stack.Screen name="MainTabs" component={MainTabs} />


         </Stack.Navigator>
    </NavigationContainer>
  );
}
