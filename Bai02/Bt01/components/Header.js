import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/appStyles';

export default function Header({ totalGuests, onOpenCart }) {
  return (
    <View style={styles.header}>
      <View>
        <View style={styles.brandRow}>
          <Text style={styles.brand}>VietTravel</Text>
          <View style={styles.versionPill}>
            <Text style={styles.versionPillText}>MyApp_V2</Text>
          </View>
        </View>
        <Text style={styles.brandSub}>
          Trần Huỳnh Vũ · CD-CNTT18B33 · 8 điểm đến Việt Nam
        </Text>
      </View>

      <TouchableOpacity style={styles.cartBadgeBtn} onPress={onOpenCart} activeOpacity={0.85}>
        <Text style={styles.cartBadgeText}>Lịch trình ({totalGuests})</Text>
      </TouchableOpacity>
    </View>
  );
}
