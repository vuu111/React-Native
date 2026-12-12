import React from 'react';
import { TouchableOpacity, View, Image, Text } from 'react-native';
import styles from '../styles/travelStyles';

/**
 * Component FavoriteCard: Thẻ hiển thị địa điểm trong danh sách yêu thích
 */
export default function FavoriteCard({ item, onPress, onRemove }) {
  return (
    <TouchableOpacity
      style={styles.favCard}
      activeOpacity={0.88}
      onPress={() => onPress?.(item)}
    >
      <Image source={{ uri: item.image }} style={styles.favImg} resizeMode="cover" />
      <View style={styles.favBody}>
        <View>
          <Text style={styles.favTitle} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.favMeta}>
            📍 {item.location} · ★ {item.rating}
          </Text>
        </View>

        <View style={styles.favActions}>
          <Text style={styles.destPrice}>{item.priceLabel}</Text>
          <TouchableOpacity
            style={styles.removeFavBtn}
            onPress={() => onRemove?.(item.id)}
            activeOpacity={0.85}
          >
            <Text style={styles.removeFavText}>Bỏ thích</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}
