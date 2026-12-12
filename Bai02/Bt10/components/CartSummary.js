import React from 'react';
import { View, Text } from 'react-native';
import { useSelector } from 'react-redux';
import styles from '../styles/shopStyles';
import { selectCartTotalPrice, selectCartTotalQuantity } from '../store/cartSlice';
import { formatCurrency } from '../data/shopProducts';

/**
 * Component CartSummary: Tự động tính tổng số lượng và tổng tiền từ Redux Store
 */
export default function CartSummary() {
  const totalQuantity = useSelector(selectCartTotalQuantity);
  const totalPrice = useSelector(selectCartTotalPrice);

  return (
    <View style={styles.summaryCard}>
      <Text style={styles.summaryTitle}>🧾 Tóm tắt giỏ hàng (Redux)</Text>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryKey}>Tổng số lượng sản phẩm</Text>
        <Text style={styles.summaryVal}>{totalQuantity} sản phẩm</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryKey}>Phí giao hàng</Text>
        <Text style={[styles.summaryVal, { color: '#059669' }]}>Miễn phí</Text>
      </View>
      <View style={[styles.summaryRow, { borderBottomWidth: 0 }]}>
        <Text style={styles.summaryKey}>Tổng thanh toán</Text>
        <Text style={[styles.summaryVal, { color: '#7C3AED', fontSize: 16 }]}>
          {formatCurrency(totalPrice)}
        </Text>
      </View>
    </View>
  );
}
