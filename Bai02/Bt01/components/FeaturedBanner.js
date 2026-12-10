import React from 'react';
import { TouchableOpacity, Image, View, Text } from 'react-native';
import styles from '../styles/appStyles';

export default function FeaturedBanner({ tour, onSelect }) {
  if (!tour) return null;

  return (
    <TouchableOpacity
      style={styles.featuredBanner}
      activeOpacity={0.9}
      onPress={() => onSelect(tour)}
    >
      <Image source={{ uri: tour.image }} style={styles.featuredImg} resizeMode="cover" />

      {/* Nhãn nổi dùng position: 'absolute' + transform rotate */}
      <View style={styles.featuredHotBadge}>
        <Text style={styles.featuredHotText}>★ NỔI BẬT HÔM NAY</Text>
      </View>

      <View style={styles.featuredOverlay}>
        <Text style={styles.featuredKicker}>
          Gợi ý đặc biệt · {tour.weather}
        </Text>
        <Text style={styles.featuredTitle}>{tour.name}</Text>
        <Text style={styles.featuredSub}>
          {tour.duration} · {tour.accommodation}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
