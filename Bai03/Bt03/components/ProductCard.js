import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { formatCurrency } from '../data/productsData';
import styles from '../styles/screenStyles';

/**
 * ProductCard — Component thẻ sản phẩm tách riêng, tự thích ứng layout 1 cột hoặc 2-3 cột
 */
export default function ProductCard({ product, numColumns, onPress }) {
  const isSingleCol = numColumns === 1;

  return (
    <TouchableOpacity
      style={[
        styles.productCard,
        isSingleCol && styles.productCardSingle,
        { borderBottomColor: product.accentColor || '#0EA5E9' },
      ]}
      activeOpacity={0.88}
      onPress={() => onPress?.(product)}
    >
      <View style={isSingleCol ? styles.imageWrapSingle : styles.imageWrapGrid}>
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
        <View>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryText}>{product.category}</Text>
          </View>
          <Text style={styles.productName} numberOfLines={2}>
            {product.name}
          </Text>
          <Text style={styles.productDesc} numberOfLines={isSingleCol ? 2 : 2}>
            {product.description}
          </Text>
        </View>

        <View style={styles.cardFooter}>
          <Text style={styles.productPrice}>{formatCurrency(product.price)}</Text>
          <Text style={styles.colModeHint}>{numColumns} cột</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
