import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { formatDistance } from '../utils/geoUtils';
import styles from '../styles/gpsStyles';

/**
 * TripHistoryCard — Hiển thị lịch sử các hành trình đã lưu trên AsyncStorage & chia sẻ qua Clipboard
 */
export default function TripHistoryCard({ trips, onCopyTrip, onClearTrips }) {
  return (
    <View style={styles.historyCard}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>Lịch sử hành trình ({trips.length})</Text>
        {trips.length > 0 ? (
          <TouchableOpacity onPress={onClearTrips} activeOpacity={0.7}>
            <Text style={styles.clearLink}>Xóa lịch sử</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {trips.length === 0 ? (
        <Text style={styles.emptyHistory}>
          Chưa có hành trình nào được lưu. Nhấn "Bắt đầu hành trình" rồi "Kết thúc hành trình" để lưu nhật ký.
        </Text>
      ) : (
        trips.map((trip, index) => (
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
              Từ {trip.startTime} → {trip.endTime} · {trip.pointsCount} điểm tọa độ{'\n'}
              Tọa độ cuối: {trip.lastCoord.latitude.toFixed(5)},{' '}
              {trip.lastCoord.longitude.toFixed(5)}
            </Text>

            <TouchableOpacity
              style={styles.tripCopyBtn}
              onPress={() => onCopyTrip(trip)}
              activeOpacity={0.8}
            >
              <Text style={styles.tripCopyText}>✓ Sao chép thông tin chia sẻ</Text>
            </TouchableOpacity>
          </View>
        ))
      )}
    </View>
  );
}
