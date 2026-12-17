import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/deviceStyles';

/**
 * Header — Thanh tiêu đề ứng dụng giám sát trạng thái thiết bị (DeviceStateApp)
 */
export default function Header({ listenerActive }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerTopRow}>
        <View style={styles.brandRow}>
          <Text style={styles.appTitle}>DeviceStateApp</Text>
          <View style={styles.appBadge}>
            <Text style={styles.appBadgeText}>LIVE API</Text>
          </View>
        </View>

        <View style={styles.livePill}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>
            {listenerActive ? 'Đang giám sát' : 'Đã dừng'}
          </Text>
        </View>
      </View>

      <Text style={styles.headerSub}>Ứng dụng giám sát trạng thái thiết bị</Text>
      <Text style={styles.headerMeta}>
        Bài 3 · AppState & NetInfo API · Trần Huỳnh Vũ · CD-CNTT18B33
      </Text>
    </View>
  );
}
