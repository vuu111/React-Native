import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/alertStyles';

/**
 * Header — Thanh tiêu đề ứng dụng xác nhận thao tác (AllertApp)
 */
export default function Header({ sessionEnded }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerTopRow}>
        <View style={styles.brandRow}>
          <Text style={styles.appTitle}>AllertApp</Text>
          <View style={styles.appBadge}>
            <Text style={styles.appBadgeText}>ALERT API</Text>
          </View>
        </View>

        <View
          style={[
            styles.sessionPill,
            sessionEnded ? styles.sessionPillEnded : styles.sessionPillActive,
          ]}
        >
          <View
            style={[
              styles.sessionDot,
              { backgroundColor: sessionEnded ? '#FB7185' : '#34D399' },
            ]}
          />
          <Text style={styles.sessionText}>
            {sessionEnded ? 'Đã kết thúc phiên' : 'Phiên đang mở'}
          </Text>
        </View>
      </View>

      <Text style={styles.headerSubtitle}>Ứng dụng xác nhận thao tác</Text>
      <Text style={styles.headerMeta}>
        Bài 3 · Sử dụng API Alert · Trần Huỳnh Vũ · CD-CNTT18B33
      </Text>
    </View>
  );
}
