import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/alertStyles';

const STATUS_META = {
  idle: {
    bannerStyle: styles.bannerIdle,
    pillColor: '#64748B',
    badgeText: 'Chờ thao tác',
  },
  success: {
    bannerStyle: styles.bannerSuccess,
    pillColor: '#10B981',
    badgeText: 'Thành công',
  },
  danger: {
    bannerStyle: styles.bannerDanger,
    pillColor: '#EF4444',
    badgeText: 'Đồng ý xóa',
  },
  cancel: {
    bannerStyle: styles.bannerCancel,
    pillColor: '#D97706',
    badgeText: 'Hủy bỏ',
  },
  exit: {
    bannerStyle: styles.bannerExit,
    pillColor: '#4F46E5',
    badgeText: 'Kết thúc phiên',
  },
};

/**
 * ResultBox — Hiển thị kết quả lựa chọn của người dùng và nhật ký thao tác
 */
export default function ResultBox({
  latestResult,
  history,
  sessionEnded,
  onRestartSession,
  onClearHistory,
}) {
  const meta = STATUS_META[latestResult.status] || STATUS_META.idle;

  return (
    <View style={styles.resultCard}>
      <View style={styles.resultHeader}>
        <Text style={styles.cardTitle}>Kết quả lựa chọn</Text>
        <View style={[styles.choicePill, { backgroundColor: meta.pillColor }]}>
          <Text style={styles.choicePillText}>{latestResult.choiceLabel}</Text>
        </View>
      </View>

      <View style={[styles.resultBanner, meta.bannerStyle]}>
        <View style={styles.resultTopLine}>
          <View style={[styles.choicePill, { backgroundColor: meta.pillColor }]}>
            <Text style={styles.choicePillText}>{meta.badgeText}</Text>
          </View>
          <Text style={styles.timeText}>{latestResult.timestamp}</Text>
        </View>

        <Text style={styles.resultTitle}>{latestResult.title}</Text>
        <Text style={styles.resultMessage}>{latestResult.detail}</Text>

        {sessionEnded ? (
          <TouchableOpacity
            style={styles.restartBtn}
            activeOpacity={0.85}
            onPress={onRestartSession}
          >
            <Text style={styles.restartBtnText}>↻ Khởi động lại phiên làm việc</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.historySection}>
        <View style={styles.historyHeaderRow}>
          <Text style={styles.historyTitle}>
            Nhật ký lựa chọn ({history.length})
          </Text>
          {history.length > 0 ? (
            <TouchableOpacity onPress={onClearHistory} activeOpacity={0.7}>
              <Text style={styles.clearHistoryText}>Xóa nhật ký</Text>
            </TouchableOpacity>
          ) : null}
        </View>

        {history.length === 0 ? (
          <Text style={styles.emptyHistory}>
            Chưa có lựa chọn nào được ghi nhận. Hãy nhấn một nút phía trên.
          </Text>
        ) : (
          history.map((entry) => {
            const itemMeta = STATUS_META[entry.status] || STATUS_META.idle;
            return (
              <View key={entry.id} style={styles.historyItem}>
                <View style={styles.historyLeft}>
                  <Text style={styles.historyAction}>
                    {entry.actionName} · {entry.timestamp}
                  </Text>
                  <Text style={styles.historyChoice}>{entry.detail}</Text>
                </View>
                <View
                  style={[styles.historyBadge, { backgroundColor: itemMeta.pillColor }]}
                >
                  <Text style={styles.historyBadgeText}>{entry.choiceLabel}</Text>
                </View>
              </View>
            );
          })
        )}
      </View>
    </View>
  );
}
