import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/noteStyles';

/**
 * Header — Thanh tiêu đề ứng dụng quản lý ghi chú Offline (OfflineNoteApp)
 */
export default function Header({ totalNotes, hasDraft }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerTopRow}>
        <View style={styles.brandRow}>
          <Text style={styles.appTitle}>OfflineNoteApp</Text>
          <View style={styles.appBadge}>
            <Text style={styles.appBadgeText}>6 API</Text>
          </View>
        </View>

        <View style={styles.draftPill}>
          <Text style={styles.draftPillText}>
            {hasDraft ? '✓ Đã lưu nháp' : `${totalNotes} ghi chú`}
          </Text>
        </View>
      </View>

      <Text style={styles.headerSub}>Quản lý ghi chú Offline</Text>
      <Text style={styles.headerMeta}>
        AsyncStorage · AppState · Clipboard · Keyboard · PanResponder · Alert
      </Text>
    </View>
  );
}
