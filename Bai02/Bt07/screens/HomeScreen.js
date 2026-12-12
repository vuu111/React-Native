import React from 'react';
import { SafeAreaView, ScrollView, View, Text } from 'react-native';
import styles from '../styles/bookingStyles';
import { SERVICES } from '../data/servicesData';
import ServiceCard from '../components/ServiceCard';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Banner trang chủ */}
        <View style={styles.heroBanner}>
          <View style={styles.brandRow}>
            <Text style={styles.heroTitle}>BookingApp</Text>
            <View style={styles.appPill}>
              <Text style={styles.appPillText}>ĐẶT LỊCH 24/7</Text>
            </View>
          </View>
          <Text style={styles.heroSub}>
            Trần Huỳnh Vũ · CD-CNTT18B33 · Chọn dịch vụ yêu thích và đặt lịch hẹn nhanh chóng
          </Text>

          <View style={styles.bannerHighlight}>
            <Text style={styles.bannerHighlightTitle}>
              ✨ Ưu đãi đặt lịch trực tuyến hôm nay
            </Text>
            <Text style={styles.bannerHighlightDesc}>
              Đặt lịch trước theo khung giờ linh hoạt — hỗ trợ thay đổi lịch hẹn trước khi xác nhận.
            </Text>
          </View>
        </View>

        {/* Danh sách dịch vụ */}
        <View style={styles.sectionWrap}>
          <Text style={styles.sectionTitle}>Danh sách dịch vụ ({SERVICES.length})</Text>
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onPress={(item) => navigation.navigate('ServiceDetailScreen', { service: item })}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
