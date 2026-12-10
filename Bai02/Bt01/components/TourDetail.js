import React from 'react';
import { SafeAreaView, StatusBar, View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import styles from '../styles/appStyles';
import { formatPrice } from '../data/toursData';

export default function TourDetail({ tour, isFav, onBack, onToggleFavorite, onBookNow }) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F766E" />
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.headerAction}>
          <Text style={styles.headerActionText}>← Quay lại</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          Thông tin hành trình
        </Text>
        <TouchableOpacity onPress={() => onToggleFavorite(tour.id)} style={styles.favPillBtn}>
          <Text style={styles.favBtnText}>{isFav ? '♥ Đã lưu' : '♡ Lưu'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.detail}>
        <Image source={{ uri: tour.image }} style={styles.detailImage} resizeMode="cover" />

        <Text style={styles.detailMeta}>
          {tour.region} · {tour.location} · ★ {tour.rating} ({tour.reviewCount} đánh giá)
        </Text>
        <Text style={styles.detailName}>{tour.name}</Text>
        <Text style={styles.detailPrice}>{formatPrice(tour.price)} / khách</Text>

        {/* Bảng thông số chuyến đi 2x2 dùng Flexbox flexWrap + borderLeftWidth */}
        <View style={styles.infoGrid}>
          <View style={styles.infoBox}>
            <Text style={styles.infoBoxLabel}>Thời lượng & Mùa đẹp</Text>
            <Text style={styles.infoBoxValue}>{tour.duration}</Text>
            <Text style={styles.infoBoxSub}>{tour.bestSeason}</Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.infoBoxLabel}>Thời tiết tham khảo</Text>
            <Text style={styles.infoBoxValue}>{tour.weather}</Text>
            <Text style={styles.infoBoxSub}>{tour.departure}</Text>
          </View>
          <View style={[styles.infoBox, { width: '100%' }]}>
            <Text style={styles.infoBoxLabel}>Lưu trú tiêu chuẩn</Text>
            <Text style={styles.infoBoxValue}>{tour.accommodation}</Text>
          </View>
        </View>

        <Text style={styles.detailLabel}>Giới thiệu hành trình</Text>
        <Text style={styles.detailText}>{tour.summary}</Text>

        <Text style={styles.detailLabel}>Lịch trình dự kiến</Text>
        {tour.itinerary.map((step, idx) => (
          <View key={idx} style={styles.dayCard}>
            <Text style={styles.dayTitle}>
              {step.day} — {step.title}
            </Text>
            <Text style={styles.dayDesc}>{step.detail}</Text>
          </View>
        ))}

        <Text style={styles.detailLabel}>Ẩm thực địa phương nên thử</Text>
        {tour.cuisine.map((food, idx) => (
          <Text key={idx} style={styles.highlightItem}>
            • {food}
          </Text>
        ))}

        <Text style={styles.detailLabel}>Dịch vụ bao gồm</Text>
        {tour.included.map((inc, idx) => (
          <Text key={idx} style={styles.highlightItem}>
            ✓ {inc}
          </Text>
        ))}

        <TouchableOpacity style={styles.primaryBtn} onPress={onBookNow}>
          <Text style={styles.primaryBtnText}>Đặt tour này ngay</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
