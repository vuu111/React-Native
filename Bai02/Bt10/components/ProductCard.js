import React from 'react';
import { TouchableOpacity, View, Image, Text } from 'react-native';
import styles from '../styles/shopStyles';
import { formatCurrency } from '../data/shopProducts';

/**
 * Component ProductCard: Thẻ sản phẩm trong danh sách 8 sản phẩm
 */
export default function ProductCard({ product, onSelect, onAddToCart }) {
  return (
    <TouchableOpacity
      style={styles.productCard}
      activeOpacity={0.88}
      onPress={() => onSelect?.(product)}
    >
      <View style={styles.imgWrap}>
        <Image source={{ uri: product.image }} style={styles.productImg} resizeMode="cover" />
        {product.badge ? (
          <View style={styles.promoBadge}>
            <Text style={styles.promoBadgeText}>{product.badge}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.cardBody}>
        <View style={styles.catTag}>
          <Text style={styles.catTagText}>{product.category}</Text>
        </View>
        <Text style={styles.productName} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.productPrice}>{formatCurrency(product.price)}</Text>

        <TouchableOpacity
          style={styles.addBtn}
          activeOpacity={0.85}
          onPress={() => onAddToCart?.(product)}
        >
          <Text style={styles.addBtnText}>+ Thêm vào giỏ</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}
