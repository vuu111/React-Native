import React from 'react';
import { View, Text, TouchableOpacity, Linking } from 'react-native';
import {
  calculateAvgSpeedKmh,
  formatDistance,
  formatDuration,
} from '../utils/geoUtils';
import styles from '../styles/gpsStyles';

/**
 * TrackerCard — Hiển thị tọa độ, độ chính xác, thời lượng, tốc độ TB, quãng đường & xử lý từ chối quyền
 */
export default function TrackerCard({
  permissionStatus,
  currentLocation,
  totalDistance,
  elapsedSeconds,
  pointsCount,
  isTracking,
  statusMsg,
  statusType,
  onRequestPermission,
  onStartTrip,
  onStopTrip,
  onCopyCurrent,
}) {
  const isDenied = permissionStatus === 'denied';
  const avgSpeedKmh = calculateAvgSpeedKmh(totalDistance, elapsedSeconds);

  return (
    <View style={styles.card}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>Theo dõi vị trí GPS</Text>
        <View
          style={[
            styles.permBadge,
            isDenied ? styles.permDenied : styles.permGranted,
          ]}
        >
          <Text style={styles.permText}>
            {permissionStatus === 'granted'
              ? 'Đã cấp quyền'
              : isDenied
              ? 'Từ chối quyền'
              : 'Đang kiểm tra'}
          </Text>
        </View>
      </View>

      {isDenied ? (
        <View style={styles.deniedBox}>
          <Text style={styles.deniedTitle}>
            Chưa được cấp quyền truy cập vị trí
          </Text>
          <Text style={styles.deniedDesc}>
            Bạn đã từ chối quyền GPS. Vui lòng cấp lại quyền vị trí hoặc mở phần
            Cài đặt thiết bị để sử dụng chức năng theo dõi hành trình.
          </Text>
          <View style={styles.deniedActions}>
            <TouchableOpacity
              style={styles.retryPermBtn}
              onPress={onRequestPermission}
              activeOpacity={0.85}
            >
              <Text style={styles.deniedBtnText}>Cấp lại quyền</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.settingsBtn}
              onPress={() => Linking.openSettings?.()}
              activeOpacity={0.85}
            >
              <Text style={styles.deniedBtnText}>Mở Cài đặt</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : null}

      <View style={styles.metricsGrid}>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Vĩ độ (Latitude)</Text>
          <Text style={styles.metricValue}>
            {currentLocation ? currentLocation.latitude.toFixed(6) : '--.------'}
          </Text>
        </View>

        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Kinh độ (Longitude)</Text>
          <Text style={styles.metricValue}>
            {currentLocation
              ? currentLocation.longitude.toFixed(6)
              : '--.------'}
          </Text>
        </View>

        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Độ chính xác</Text>
          <Text style={styles.metricValue}>
            {currentLocation?.accuracy != null
              ? `±${Math.round(currentLocation.accuracy)} m`
              : '-- m'}
          </Text>
        </View>

        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Thời gian ghi nhận</Text>
          <Text style={styles.metricValue}>
            {currentLocation?.timeLabel || '--:--:--'}
          </Text>
        </View>

        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Tổng quãng đường</Text>
          <Text style={[styles.metricValue, styles.metricHighlight]}>
            {formatDistance(totalDistance)}
          </Text>
        </View>

        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Số điểm tọa độ</Text>
          <Text style={styles.metricValue}>{pointsCount} điểm</Text>
        </View>

        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Thời lượng hành trình</Text>
          <Text style={styles.metricValue}>
            {formatDuration(elapsedSeconds)}
          </Text>
        </View>

        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Tốc độ trung bình</Text>
          <Text style={styles.metricValue}>{avgSpeedKmh.toFixed(1)} km/h</Text>
        </View>
      </View>

      <View style={styles.btnRow}>
        {!isTracking ? (
          <TouchableOpacity
            style={styles.startBtn}
            onPress={onStartTrip}
            activeOpacity={0.85}
          >
            <Text style={styles.actionBtnText}>▶ Bắt đầu hành trình</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.stopBtn}
            onPress={onStopTrip}
            activeOpacity={0.85}
          >
            <Text style={styles.actionBtnText}>■ Kết thúc hành trình</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.shareBtn}
          onPress={onCopyCurrent}
          activeOpacity={0.85}
        >
          <Text style={styles.actionBtnText}>✓ Sao chép</Text>
        </TouchableOpacity>
      </View>

      {statusMsg ? (
        <View
          style={[
            styles.statusStrip,
            statusType === 'error' && styles.statusErrorStrip,
          ]}
        >
          <Text
            style={[
              styles.statusStripText,
              statusType === 'error' && styles.statusErrorText,
            ]}
          >
            {statusMsg}
          </Text>
        </View>
      ) : null}
    </View>
  );
}
