import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/gpsStyles';

/**
 * Header — Thanh tiêu đề ứng dụng nhật ký hành trình GPS (GPSApp)
 */
export default function Header({ isTracking, appState }) {
  const isPausedInBackground = isTracking && appState !== 'active';

  return (
    <View style={styles.header}>
      <View style={styles.headerTopRow}>
        <View style={styles.brandRow}>
          <Text style={styles.appTitle}>GPSApp</Text>
          <View style={styles.appBadge}>
            <Text style={styles.appBadgeText}>LOCATION API</Text>
          </View>
        </View>

        <View
          style={[
            styles.trackingPill,
            isPausedInBackground
              ? styles.trackingPaused
              : isTracking
              ? styles.trackingActive
              : styles.trackingIdle,
          ]}
        >
          <View
            style={[
              styles.trackingDot,
              {
                backgroundColor: isPausedInBackground
                  ? '#FBBF24'
                  : isTracking
                  ? '#34D399'
                  : '#CBD5E1',
              },
            ]}
          />
          <Text style={styles.trackingText}>
            {isPausedInBackground
              ? 'Tạm dừng nền'
              : isTracking
              ? 'Đang ghi hành trình'
              : 'Đang chờ'}
          </Text>
        </View>
      </View>

      <Text style={styles.headerSub}>Nhật ký hành trình GPS</Text>
      <View style={styles.headerMetaRow}>
        <Text style={styles.headerMeta}>
          expo-location · AsyncStorage · AppState · Clipboard · Linking · Alert
        </Text>
      </View>
    </View>
  );
}
