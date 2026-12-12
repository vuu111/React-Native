import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, Pressable } from 'react-native';
import styles from '../styles/bookingStyles';
import { SERVICES } from '../data/servicesData';
import BookingSummary from '../components/BookingSummary';

export default function ConfirmationScreen({ route, navigation }) {
  const {
    service = SERVICES[0],
    date = '12/12/2026',
    time = '08:30',
    customerName = 'Khách hàng',
    note = '',
  } = route?.params || {};

  const [confirmed, setConfirmed] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {confirmed ? (
          <View style={styles.successBanner}>
            <Text style={styles.successTitle}>🎉 Đặt lịch thành công!</Text>
            <Text style={styles.successDesc}>
              Mã lịch hẹn #BK-2026 đã được ghi nhận cho {customerName} vào lúc {time} ngày {date}.
            </Text>
          </View>
        ) : (
          <View style={[styles.formCard, { marginTop: 16 }]}>
            <Text style={styles.sectionTitle}>Kiểm tra lại thông tin đặt lịch</Text>
            <Text style={{ fontSize: 12.5, color: '#64748B', lineHeight: 19 }}>
              Bạn có thể quay lại để thay đổi ngày, giờ hoặc tên khách hàng trước khi nhấn Xác nhận.
            </Text>
          </View>
        )}

        <BookingSummary
          service={service}
          date={date}
          time={time}
          customerName={customerName}
          note={note}
        />

        <View style={{ paddingHorizontal: 16 }}>
          {!confirmed ? (
            <>
              <Pressable style={styles.primaryBtn} onPress={() => setConfirmed(true)}>
                <Text style={styles.primaryBtnText}>✓ Xác nhận đặt lịch</Text>
              </Pressable>

              <Pressable style={styles.outlineBtn} onPress={() => navigation.goBack()}>
                <Text style={styles.outlineBtnText}>← Quay lại thay đổi lịch hẹn</Text>
              </Pressable>
            </>
          ) : (
            <Pressable
              style={styles.primaryBtn}
              onPress={() => navigation.popToTop()}
            >
              <Text style={styles.primaryBtnText}>🏠 Về trang chủ BookingApp</Text>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
