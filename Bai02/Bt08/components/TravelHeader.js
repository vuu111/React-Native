import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/travelStyles';

/**
 * Component TravelHeader: Tiêu đề ứng dụng, nút mở Drawer Navigation và số địa điểm yêu thích
 */
export default function TravelHeader({ title = 'TravellingApp', subtitle, favCount = 0, onOpenDrawer }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.menuBtn} onPress={onOpenDrawer} activeOpacity={0.85}>
          <Text style={styles.menuBtnText}>☰</Text>
        </TouchableOpacity>

        <View style={styles.headerTitleWrap}>
          <View style={styles.brandRow}>
            <Text style={styles.headerTitle}>{title}</Text>
            <View style={styles.appPill}>
              <Text style={styles.appPillText}>VIỆT NAM</Text>
            </View>
          </View>
          {subtitle ? <Text style={styles.headerSub}>{subtitle}</Text> : null}
        </View>

        <View style={styles.favBadge}>
          <Text style={styles.favBadgeText}>♥ {favCount}</Text>
        </View>
      </View>
    </View>
  );
}
