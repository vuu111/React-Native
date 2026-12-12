import React, { useState } from 'react';
import { SafeAreaView, View, Text, Switch } from 'react-native';
import styles from '../styles/travelStyles';
import { useTravel } from '../data/TravelContext';
import TravelHeader from '../components/TravelHeader';

export function AboutScreen({ navigation }) {
  const { favoriteIds } = useTravel();
  return (
    <SafeAreaView style={styles.safeArea}>
      <TravelHeader
        title="Giới thiệu"
        subtitle="Drawer Navigation · TravellingApp"
        favCount={favoriteIds.length}
        onOpenDrawer={() => navigation.openDrawer()}
      />
      <View style={styles.drawerPageCard}>
        <Text style={styles.drawerPageTitle}>🌏 Về ứng dụng TravellingApp</Text>
        <Text style={styles.drawerPageText}>
          TravellingApp là ứng dụng khám phá các điểm đến du lịch nổi bật tại Việt Nam, kết hợp
          đầy đủ 3 kiểu điều hướng: Bottom Tab Navigation (Trang chủ, Yêu thích, Cá nhân), Drawer
          Navigation (Giới thiệu, Cài đặt, Liên hệ) và Stack Navigation (Chi tiết địa điểm).
        </Text>
      </View>
    </SafeAreaView>
  );
}

export function SettingsScreen({ navigation }) {
  const { favoriteIds } = useTravel();
  const [notifyEnabled, setNotifyEnabled] = useState(true);
  const [offlineMode, setOfflineMode] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <TravelHeader
        title="Cài đặt"
        subtitle="Tùy chỉnh trải nghiệm ứng dụng"
        favCount={favoriteIds.length}
        onOpenDrawer={() => navigation.openDrawer()}
      />
      <View style={styles.drawerPageCard}>
        <Text style={styles.drawerPageTitle}>⚙️ Thiết lập hệ thống</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoKey}>Thông báo ưu đãi du lịch</Text>
          <Switch value={notifyEnabled} onValueChange={setNotifyEnabled} />
        </View>
        <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
          <Text style={styles.infoKey}>Lưu bản đồ ngoại tuyến</Text>
          <Switch value={offlineMode} onValueChange={setOfflineMode} />
        </View>
      </View>
    </SafeAreaView>
  );
}

export function ContactScreen({ navigation }) {
  const { favoriteIds } = useTravel();
  return (
    <SafeAreaView style={styles.safeArea}>
      <TravelHeader
        title="Liên hệ"
        subtitle="Thông tin hỗ trợ TravellingApp"
        favCount={favoriteIds.length}
        onOpenDrawer={() => navigation.openDrawer()}
      />
      <View style={styles.drawerPageCard}>
        <Text style={styles.drawerPageTitle}>📞 Liên hệ hỗ trợ</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoKey}>Sinh viên thực hiện</Text>
          <Text style={styles.infoVal}>Trần Huỳnh Vũ</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoKey}>MSSV / Lớp</Text>
          <Text style={styles.infoVal}>CD-CNTT18B33 · CĐ-CNTT18B</Text>
        </View>
        <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
          <Text style={styles.infoKey}>Địa chỉ</Text>
          <Text style={styles.infoVal}>Nha Trang, Khánh Hòa</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
