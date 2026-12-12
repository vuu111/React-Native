import React from 'react';
import { TouchableOpacity, View, Image, Text } from 'react-native';
import styles from '../styles/travelStyles';

/**
 * Component DestinationCard: Thẻ địa điểm du lịch 2 cột + nút yêu thích nổi
 */
export default function DestinationCard({ item, isFavorite, onToggleFavorite, onPress }) {
  return (
    <TouchableOpacity
      style={styles.destCard}
      activeOpacity={0.88}
      onPress={() => onPress?.(item)}
    >
      <View style={styles.destImgWrap}>
        <Image source={{ uri: item.image }} style={styles.destImg} resizeMode="cover" />
        <TouchableOpacity
          style={styles.heartBtn}
          onPress={() => onToggleFavorite?.(item.id)}
          activeOpacity={0.8}
        >
          <Text style={styles.heartText}>{isFavorite ? '♥' : '♡'}</Text>
        </TouchableOpacity>
        <View style={styles.ratingFloat}>
          <Text style={styles.ratingFloatText}>★ {item.rating}</Text>
        </View>
      </View>

      <View style={styles.destBody}>
        <Text style={styles.destLoc}>📍 {item.location}</Text>
        <Text style={styles.destName} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.destPrice}>{item.priceLabel}</Text>
      </View>
    </TouchableOpacity>
  );
}
