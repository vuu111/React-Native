import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { useSelector } from 'react-redux';
import styles from '../styles/shopStyles';
import { selectCartTotalQuantity } from '../store/cartSlice';

/**
 * Component CartBadge: Đọc tổng số lượng sản phẩm từ Redux Store và hiển thị trên biểu tượng giỏ hàng
 */
export default function CartBadge({ onPress }) {
  const totalQuantity = useSelector(selectCartTotalQuantity);

  return (
    <TouchableOpacity style={styles.cartBadgeBtn} activeOpacity={0.85} onPress={onPress}>
      <Text style={styles.cartBadgeBtnText}>🛒 Giỏ</Text>
      <View style={styles.countBubble}>
        <Text style={styles.countBubbleText}>{totalQuantity}</Text>
      </View>
    </TouchableOpacity>
  );
}
