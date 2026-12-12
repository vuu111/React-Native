import React from 'react';
import { SafeAreaView, ScrollView, View, Text, Image, Pressable } from 'react-native';
import styles from '../styles/bookingStyles';
import { SERVICES, formatCurrency } from '../data/servicesData';

export default function ServiceDetailScreen({ route, navigation }) {
  const service = route?.params?.service || SERVICES[0];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image source={{ uri: service.image }} style={styles.detailImg} resizeMode="cover" />

        <View style={styles.detailCard}>
          <View style={styles.catPill}>
            <Text style={styles.catPillText}>{service.category}</Text>
          </View>
          <Text style={styles.detailTitle}>{service.name}</Text>

          <View style={styles.detailInfoRow}>
            <View style={styles.detailChipBox}>
              <Text style={styles.detailChipLabel}>THỜI LƯỢNG</Text>
              <Text style={styles.detailChipVal}>⏱ {service.duration}</Text>
            </View>
            <View style={styles.detailChipBox}>
              <Text style={styles.detailChipLabel}>GIÁ DỊCH VỤ</Text>
              <Text style={[styles.detailChipVal, { color: '#EA580C' }]}>
                {formatCurrency(service.price)}
              </Text>
            </View>
          </View>

          <Text style={styles.detailDesc}>{service.description}</Text>

          <Pressable
            style={styles.primaryBtn}
            onPress={() => navigation.navigate('BookingScreen', { service })}
          >
            <Text style={styles.primaryBtnText}>Đặt lịch dịch vụ này →</Text>
          </Pressable>

          <Pressable style={styles.outlineBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.outlineBtnText}>← Quay lại danh sách</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
