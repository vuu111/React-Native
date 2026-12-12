import React from 'react';
import { StatusBar } from 'react-native';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { store } from './store/store';
import ShopHomeScreen from './screens/ShopHomeScreen';
import DetailScreen from './screens/DetailScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import CartBadge from './components/CartBadge';

const Stack = createNativeStackNavigator();

/**
 * ShoppingApp — Bài tập 10: Ứng dụng giỏ hàng mini với Redux (Bai02 / Bt10)
 * Sinh viên: Trần Huỳnh Vũ · MSSV: CD-CNTT18B33 · Lớp: CĐ-CNTT18B
 */
export default function App() {
  return (
    <Provider store={store}>
      <StatusBar barStyle="light-content" backgroundColor="#1E293B" />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#1E293B' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: '800', fontSize: 16 },
          }}
        >
          <Stack.Screen
            name="ShopHomeScreen"
            component={ShopHomeScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ProductDetailScreen"
            component={DetailScreen}
            options={({ navigation, route }) => ({
              title: route?.params?.product?.name || 'Chi tiết sản phẩm',
              headerRight: () => (
                <CartBadge onPress={() => navigation.navigate('CartScreen')} />
              ),
            })}
          />
          <Stack.Screen
            name="CartScreen"
            component={CartScreen}
            options={{ title: 'Giỏ hàng của bạn' }}
          />
          <Stack.Screen
            name="CheckoutScreen"
            component={CheckoutScreen}
            options={{ title: 'Thanh toán đơn hàng' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
