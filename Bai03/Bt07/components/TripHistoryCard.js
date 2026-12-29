import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {
  calculateAvgSpeedKmh,
  formatDistance,
  formatDuration,
} from '../utils/geoUtils';
import styles from '../styles/gpsStyles';

/**
 * TripHistoryCard — Thống kê tổng hợp, lịch sử hành trình trên AsyncStorage, mở bản đồ & xóa từng chuyến
 */
export default function TripHistoryCard({
  trips,
  onCopyTrip,
  onOpenMap,
  onDeleteTrip,
  onClearTrips,
}) {
  const totalDistAll = trips.reduce(
    (sum, t) => sum + (Number(t.distanceMeters) || 0),
    0
  );
  const totalPointsAll = trips.reduce(
    (sum, t) => sum + (Number(t.pointsCount) || 0),
    0
  );

  return (
    <View style={styles.historyCard}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>Lịch sử hành trình ({trips.length})</Text>
        {trips.length > 0 ? (
          <TouchableOpacity onPress={onClearTrips} activeOpacity={0.7}>
            <Text style={styles.clearLink}>Xóa tất cả</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {trips.length > 0 ? (
        <View style={styles.summaryStrip}>
          <View style={styles.summaryCell}>
            <Text style={styles.summaryVal}>{trips.length}</Text>
            <Text style={styles.summaryLbl}>Chuyến đi</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryCell}>
            <Text style={[styles.summaryVal, styles.metricHighlight]}>
              {formatDistance(totalDistAll)}
            </Text>
            <Text style={styles.summaryLbl}>Tổng quãng đường</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryCell}>
            <Text style={styles.summaryVal}>{totalPointsAll}</Text>
            <Text style={styles.summaryLbl}>Điểm GPS</Text>
          </View>
        </View>
      ) : null}

      {trips.length === 0 ? (
        <Text style={styles.emptyHistory}>
          Chưa có hành trình nào được lưu. Nhấn "Bắt đầu hành trình" rồi "Kết
          thúc hành trình" để lưu nhật ký.
        </Text>
      ) : (
        trips.map((trip, index) => {
          const speed =
            trip.avgSpeedKmh != null
              ? trip.avgSpeedKmh
              : calculateAvgSpeedKmh(trip.distanceMeters, trip.durationSeconds);

          return (
            <View key={trip.id} style={styles.tripItem}>
              <View style={styles.tripTop}>
                <Text style={styles.tripTitle}>
                  Hành trình #{trips.length - index} · {trip.dateLabel}
                </Text>
                <View style={styles.tripDistBadge}>
                  <Text style={styles.tripDistText}>
                    {formatDistance(trip.distanceMeters)}
                  </Text>
                </View>
              </View>

              <Text style={styles.tripMeta}>
                Từ {trip.startTime} → {trip.endTime} ·{' '}
                {formatDuration(trip.durationSeconds)} · {speed.toFixed(1)} km/h
                {'\n'}
                {trip.pointsCount} điểm tọa độ · Điểm cuối:{' '}
                {trip.lastCoord.latitude.toFixed(5)},{' '}
                {trip.lastCoord.longitude.toFixed(5)}
              </Text>

              <View style={styles.tripActionsRow}>
                <TouchableOpacity
                  style={styles.tripCopyBtn}
                  onPress={() => onCopyTrip(trip)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.tripCopyText}>✓ Sao chép</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.tripMapBtn}
                  onPress={() => onOpenMap(trip.lastCoord)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.tripMapText}>↗ Bản đồ</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.tripDeleteBtn}
                  onPress={() => onDeleteTrip(trip)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.tripDeleteText}>✕ Xóa</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })
      )}
    </View>
  );
}
