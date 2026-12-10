import React from 'react';
import { TouchableOpacity, View, Image, Text } from 'react-native';
import styles from '../styles/appStyles';
import { formatPrice } from '../data/toursData';

export default function TourCard({ item, isFav, onSelect, onToggleFavorite, onAddToCart }) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.88}
      onPress={() => onSelect(item)}
    >
      <View style={styles.cardImageWrap}>
        <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="cover" />

        {/* Badge đánh giá đặt nổi (position: 'absolute') */}
        <View style={styles.ratingFloatingPill}>
          <Text style={styles.ratingFloatingText}>★ {item.rating}</Text>
        </View>

        {/* Nút yêu thích đặt nổi góc phải trên */}
        <TouchableOpacity
          style={styles.heartFloatingBtn}
          onPress={() => onToggleFavorite(item.id)}
          activeOpacity={0.8}
        >
          <Text style={styles.heartIcon}>{isFav ? '♥' : '♡'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.cardBody}>
        <View style={styles.cardCategoryBadge}>
          <Text style={styles.cardCategoryText}>{item.category}</Text>
        </View>

        <Text style={styles.cardMeta} numberOfLines={1}>
          {item.location} · {item.region}
        </Text>

        <Text style={styles.cardName} numberOfLines={2}>
          {item.name}
        </Text>

        <Text style={styles.cardDuration} numberOfLines={1}>
          {item.duration} · {item.weather.split('·')[0].trim()}
        </Text>

        <Text style={styles.cardPrice}>{formatPrice(item.price)}</Text>

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => onAddToCart(item)}
          activeOpacity={0.85}
        >
          <Text style={styles.addBtnText}>+ Đặt tour</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}
