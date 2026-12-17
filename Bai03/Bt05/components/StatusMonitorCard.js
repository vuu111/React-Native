import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/deviceStyles';

const APP_STATE_LABELS = {
  active: 'Đang hoạt động (active)',
  background: 'Chạy nền (background)',
  inactive: 'Tạm ngưng (inactive)',
};

/**
 * StatusMonitorCard — Hiển thị kết nối mạng (xanh/đỏ), loại kết nối, AppState và mốc Background/Foreground
 */
export default function StatusMonitorCard({
  appState,
  networkInfo,
  lastBackgroundTime,
  lastForegroundTime,
}) {
  const isConnected = networkInfo.isConnected;
  const appStateLabel = APP_STATE_LABELS[appState] || appState;

  return (
    <View style={styles.card}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>Trạng thái thời gian thực</Text>
      </View>

      {/* Khối trạng thái mạng: Xanh khi có mạng, Đỏ khi mất kết nối */}
      <View
        style={[
          styles.netBanner,
          isConnected ? styles.netBannerOnline : styles.netBannerOffline,
        ]}
      >
        <View style={styles.netTopRow}>
          <View
            style={[
              styles.netPill,
              isConnected ? styles.netPillOnline : styles.netPillOffline,
            ]}
          >
            <Text style={styles.netPillText}>
              {isConnected ? '● CÓ KẾT NỐI MẠNG' : '● MẤT KẾT NỐI MẠNG'}
            </Text>
          </View>

          <View style={styles.netTypeBadge}>
            <Text style={styles.netTypeText}>Loại: {networkInfo.typeLabel}</Text>
          </View>
        </View>

        <Text
          style={[
            styles.netHeadline,
            isConnected ? styles.netTextOnline : styles.netTextOffline,
          ]}
        >
          {isConnected
            ? `Thiết bị đang trực tuyến qua ${networkInfo.typeLabel}`
            : 'Thiết bị đang ngoại tuyến (Offline)'}
        </Text>
        <Text style={styles.netSub}>
          Trạng thái mạng được cập nhật tự động qua NetInfo Listener.
        </Text>
      </View>

      {/* AppState & Loại kết nối */}
      <View style={styles.stateGrid}>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Trạng thái ứng dụng</Text>
          <Text
            style={[
              styles.metricValue,
              appState === 'active' ? styles.appStateActive : styles.appStateBg,
            ]}
          >
            {appStateLabel}
          </Text>
        </View>

        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Loại kết nối (raw)</Text>
          <Text style={styles.metricValue}>{networkInfo.type}</Text>
        </View>
      </View>

      {/* Thời điểm Background / Foreground */}
      <View style={styles.timeBox}>
        <View style={styles.timeRow}>
          <Text style={styles.timeLabel}>Chuyển sang Background</Text>
          <Text style={styles.timeValue}>
            {lastBackgroundTime || 'Chưa ghi nhận'}
          </Text>
        </View>

        <View style={[styles.timeRow, styles.timeRowDivider]}>
          <Text style={styles.timeLabel}>Quay lại Foreground</Text>
          <Text style={styles.timeValue}>
            {lastForegroundTime || 'Chưa ghi nhận'}
          </Text>
        </View>
      </View>
    </View>
  );
}
