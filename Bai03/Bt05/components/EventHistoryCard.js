import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/deviceStyles';

const TONE_COLORS = {
  green: '#10B981',
  red: '#EF4444',
  amber: '#F59E0B',
  indigo: '#6366F1',
};

/**
 * EventHistoryCard — Hiển thị lịch sử 5 sự kiện gần nhất của AppState và NetInfo
 */
export default function EventHistoryCard({ events, onClear }) {
  return (
    <View style={styles.historyCard}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>Lịch sử 5 sự kiện gần nhất</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={styles.countTag}>
            <Text style={styles.countTagText}>{events.length}/5 sự kiện</Text>
          </View>
          {events.length > 0 ? (
            <TouchableOpacity onPress={onClear} activeOpacity={0.7}>
              <Text style={styles.clearText}>Xóa</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {events.length === 0 ? (
        <Text style={styles.emptyEvents}>
          Chưa có sự kiện nào được ghi nhận. Thử chuyển app xuống nền hoặc bật/tắt Wi-Fi.
        </Text>
      ) : (
        events.map((item) => {
          const accent = TONE_COLORS[item.tone] || '#0EA5E9';
          return (
            <View
              key={item.id}
              style={[styles.eventItem, { borderLeftColor: accent }]}
            >
              <View style={styles.eventLeft}>
                <View style={styles.eventTopLine}>
                  <View
                    style={[styles.eventSourceTag, { backgroundColor: accent }]}
                  >
                    <Text style={styles.eventSourceText}>{item.source}</Text>
                  </View>
                  <Text style={styles.eventTime}>{item.timestamp}</Text>
                </View>

                <Text style={styles.eventTitle}>{item.title}</Text>
                <Text style={styles.eventDetail}>{item.detail}</Text>
              </View>
            </View>
          );
        })
      )}

      <Text style={styles.cleanupNote}>
        * Các listener AppState và NetInfo tự động được hủy trong hàm dọn dẹp của useEffect khi Component unmount.
      </Text>
    </View>
  );
}
