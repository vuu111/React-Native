import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/screenStyles';

/**
 * ScreenInfoBanner — Hiển thị chiều rộng, chiều cao, chế độ Ngang/Dọc và số cột tự động
 */
export default function ScreenInfoBanner({
  width,
  height,
  isLandscape,
  numColumns,
}) {
  const roundedW = Math.round(width);
  const roundedH = Math.round(height);

  return (
    <View style={styles.header}>
      <View style={styles.headerTopRow}>
        <View style={styles.brandRow}>
          <Text style={styles.appTitle}>ScreenApp</Text>
          <View style={styles.appBadge}>
            <Text style={styles.appBadgeText}>DIMENSIONS API</Text>
          </View>
        </View>

        <View
          style={[
            styles.orientationPill,
            isLandscape ? styles.orientationLandscape : styles.orientationPortrait,
          ]}
        >
          <View
            style={[
              styles.orientationDot,
              { backgroundColor: isLandscape ? '#34D399' : '#818CF8' },
            ]}
          />
          <Text style={styles.orientationText}>
            {isLandscape ? 'Chế độ Ngang (Landscape)' : 'Chế độ Dọc (Portrait)'}
          </Text>
        </View>
      </View>

      <Text style={styles.headerSub}>
        Nhận diện kích thước màn hình · Trần Huỳnh Vũ · CD-CNTT18B33
      </Text>

      <View style={styles.metricsRow}>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Chiều rộng</Text>
          <Text style={styles.metricValue}>{roundedW} px</Text>
        </View>

        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Chiều cao</Text>
          <Text style={styles.metricValue}>{roundedH} px</Text>
        </View>

        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Bố cục lưới</Text>
          <Text style={[styles.metricValue, styles.metricAccent]}>
            {numColumns} cột
          </Text>
        </View>
      </View>
    </View>
  );
}
