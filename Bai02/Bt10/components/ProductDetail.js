import React from 'react';
import { View, Image, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/shopStyles';
import { formatCurrency } from '../data/shopProducts';

/**
 * Component ProductDetail: Hiển thị chi tiết sản phẩm và nút thêm vào giỏ
 */
export default function ProductDetail({ product, onAddToCart, onGoToCart }) {
  return (
    <View>
      <Image source={{ uri: product.image }} style={styles.detailImg} resizeMode="cover" />
      <View style={styles.detailSheet}>
        <View style={styles.catTag}>
          <Text style={styles.catTagText}>
            {product.category} · ★ {product.rating}
          </Text>
        </View>
        <Text style={styles.detailTitle}>{product.name}</Text>
        <Text style={styles.detailPrice}>{formatCurrency(product.price)}</Text>
        <Text style={styles.detailDesc}>{product.description}</Text>

        <TouchableOpacity
          style={styles.primaryBtn}
          activeOpacity={0.85}
          onPress={() => onAddToCart?.(product)}
        >
          <Text style={styles.primaryBtnText}>+ Thêm vào giỏ hàng</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.outlineBtn} activeOpacity={0.85} onPress={onGoToCart}>
          <Text style={styles.outlineBtnText}>🛒 Xem giỏ hàng ngay</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
