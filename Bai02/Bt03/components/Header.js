import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/productStyles';

export default function Header({ totalProducts, cartCount, onPressCart }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <View>
          <View style={styles.brandRow}>
            <Text style={styles.brandTitle}>TechStore</Text>
            <View style={styles.brandBadge}>
              <Text style={styles.brandBadgeText}>ProductApp</Text>
            </View>
          </View>
          <Text style={styles.brandSub}>
            Trần Huỳnh Vũ · CD-CNTT18B33 · {totalProducts} thiết bị công nghệ
          </Text>
        </View>

        <TouchableOpacity style={styles.cartPill} onPress={onPressCart} activeOpacity={0.85}>
          <Text style={styles.cartPillText}>🛒 Giỏ ({cartCount})</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
