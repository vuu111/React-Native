import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import ServiceDetailScreen from './screens/ServiceDetailScreen';
import BookingScreen from './screens/BookingScreen';
import ConfirmationScreen from './screens/ConfirmationScreen';

const Stack = createNativeStackNavigator();

/**
 * BookingApp — Bài tập 7: Ứng dụng đặt lịch dịch vụ (Bai02 / Bt07)
 * Sinh viên: Trần Huỳnh Vũ · MSSV: CD-CNTT18B33 · Lớp: CĐ-CNTT18B
 */
export default function App() {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#7C2D12" />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#7C2D12' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: '800', fontSize: 16 },
          }}
        >
          <Stack.Screen
            name="HomeScreen"
            component={HomeScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ServiceDetailScreen"
            component={ServiceDetailScreen}
            options={{ title: 'Chi tiết dịch vụ', headerBackTitle: 'Quay lại' }}
          />
          <Stack.Screen
            name="BookingScreen"
            component={BookingScreen}
            options={{ title: 'Đặt lịch hẹn', headerBackTitle: 'Quay lại' }}
          />
          <Stack.Screen
            name="ConfirmationScreen"
            component={ConfirmationScreen}
            options={{ title: 'Xác nhận đặt lịch', headerBackTitle: 'Thay đổi' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
