import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar, Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';

import { TravelProvider } from './data/TravelContext';
import HomeScreen from './screens/HomeScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import ProfileScreen from './screens/ProfileScreen';
import DestinationDetailScreen from './screens/DestinationDetailScreen';
import { AboutScreen, SettingsScreen, ContactScreen } from './screens/DrawerInfoScreens';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

const TAB_ICONS = {
  HomeTab: '🏝️',
  FavoritesTab: '❤️',
  ProfileTab: '👤',
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#0F766E',
        tabBarInactiveTintColor: '#64748B',
        tabBarStyle: {
          height: 60,
          paddingTop: 6,
          paddingBottom: 8,
          backgroundColor: '#FFFFFF',
          borderTopColor: '#CCFBF1',
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
        tabBarIcon: ({ focused }) => (
          <Text style={{ fontSize: focused ? 18 : 16, opacity: focused ? 1 : 0.7 }}>
            {TAB_ICONS[route.name]}
          </Text>
        ),
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ tabBarLabel: 'Trang chủ' }} />
      <Tab.Screen
        name="FavoritesTab"
        component={FavoritesScreen}
        options={{ tabBarLabel: 'Yêu thích' }}
      />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ tabBarLabel: 'Cá nhân' }} />
    </Tab.Navigator>
  );
}

function TravelStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#0F766E' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '800', fontSize: 16 },
      }}
    >
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen
        name="DestinationDetail"
        component={DestinationDetailScreen}
        options={({ route }) => ({
          title: route?.params?.item?.name || 'Chi tiết địa điểm',
          headerBackTitle: 'Quay lại',
        })}
      />
    </Stack.Navigator>
  );
}

/**
 * TravellingApp — Bài tập 8: Ứng dụng khám phá địa điểm du lịch (Bai02 / Bt08)
 * Kết hợp Tab Navigation, Drawer Navigation và Stack Navigation
 */
export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <TravelProvider>
        <StatusBar barStyle="light-content" backgroundColor="#0F766E" />
        <NavigationContainer>
          <Drawer.Navigator
            screenOptions={{
              headerShown: false,
              drawerActiveTintColor: '#0F766E',
              drawerActiveBackgroundColor: '#CCFBF1',
              drawerLabelStyle: { fontWeight: '700', fontSize: 14 },
            }}
          >
            <Drawer.Screen
              name="ExploreDrawer"
              component={TravelStack}
              options={{ drawerLabel: '🌏 Khám phá Du lịch' }}
            />
            <Drawer.Screen
              name="AboutDrawer"
              component={AboutScreen}
              options={{ drawerLabel: 'ℹ️ Giới thiệu' }}
            />
            <Drawer.Screen
              name="SettingsDrawer"
              component={SettingsScreen}
              options={{ drawerLabel: '⚙️ Cài đặt' }}
            />
            <Drawer.Screen
              name="ContactDrawer"
              component={ContactScreen}
              options={{ drawerLabel: '📞 Liên hệ' }}
            />
          </Drawer.Navigator>
        </NavigationContainer>
      </TravelProvider>
    </GestureHandlerRootView>
  );
}
