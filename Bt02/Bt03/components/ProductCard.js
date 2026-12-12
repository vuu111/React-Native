import React from 'react';
import { TouchableOpacity, View, Image, Text } from 'react-native';
import styles from '../styles/productStyles';
import { formatCurrency } from '../data/productsData';

/**
 * Component tái sử dụng ProductCard:
 * Nhận dữ liệu sản phẩm qua props (product, onSelect, onAddToCart)
 */
export default function ProductCard({ product, onSelect, onAddToCart }) {
  return (
    <TouchableOpacity
      style={styles.productCard}
      activeOpacity={0.88}
      onPress={() => onSelect?.(product)}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.image }}
          style={styles.productImage}
          resizeMode="cover"
        />

        {product.badge ? (
          <View style={styles.promoBadge}>
            <Text style={styles.promoBadgeText}>{product.badge}</Text>
          </View>
        ) : null}

        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>★ {product.rating}</Text>
        </View>
      </View>

      <View style={styles.cardBody}>
        <View style={styles.categoryPill}>
          <Text style={styles.categoryText}>{product.category}</Text>
        </View>

        <Text style={styles.productName} numberOfLines={2}>
          {product.name}
        </Text>

        <Text style={styles.productDesc} numberOfLines={2}>
          {product.description}
        </Text>

        <Text style={styles.productPrice}>{formatCurrency(product.price)}</Text>

        <TouchableOpacity
          style={styles.buyBtn}
          onPress={() => onAddToCart?.(product)}
          activeOpacity={0.85}
        >
          <Text style={styles.buyBtnText}>+ Thêm vào giỏ</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}
