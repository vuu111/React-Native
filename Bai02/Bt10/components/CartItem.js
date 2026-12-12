import React from 'react';
import { View, Image, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/shopStyles';
import { formatCurrency } from '../data/shopProducts';

/**
 * Component CartItem: Hiển thị từng sản phẩm trong giỏ với nút tăng (+), giảm (-) và Xóa
 */
export default function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  const { product, quantity } = item;
  return (
    <View style={styles.cartItemCard}>
      <Image source={{ uri: product.image }} style={styles.cartItemImg} resizeMode="cover" />
      <View style={styles.cartItemBody}>
        <View>
          <Text style={styles.cartItemTitle} numberOfLines={1}>
            {product.name}
          </Text>
          <Text style={styles.cartItemPrice}>
            {formatCurrency(product.price)} × {quantity} = {formatCurrency(product.price * quantity)}
          </Text>
        </View>

        <View style={styles.qtyRow}>
          <View style={styles.qtyControls}>
            <TouchableOpacity
              style={styles.qtyBtn}
              activeOpacity={0.8}
              onPress={() => onDecrease?.(product.id)}
            >
              <Text style={styles.qtyBtnText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.qtyNum}>{quantity}</Text>
            <TouchableOpacity
              style={styles.qtyBtn}
              activeOpacity={0.8}
              onPress={() => onIncrease?.(product.id)}
            >
              <Text style={styles.qtyBtnText}>+</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.deleteBtn}
            activeOpacity={0.85}
            onPress={() => onRemove?.(product.id)}
          >
            <Text style={styles.deleteBtnText}>Xóa</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
