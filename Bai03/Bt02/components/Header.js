import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/clipboardStyles';

/**
 * Header — Thanh tiêu đề ứng dụng sao chép văn bản (ClipboardApp)
 */
export default function Header({ charCount }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerTopRow}>
        <View style={styles.brandRow}>
          <Text style={styles.appTitle}>ClipboardApp</Text>
          <View style={styles.appBadge}>
            <Text style={styles.appBadgeText}>CLIPBOARD API</Text>
          </View>
        </View>

        <View style={styles.apiCounterPill}>
          <Text style={styles.apiCounterText}>{charCount} ký tự</Text>
        </View>
      </View>

      <Text style={styles.headerSubtitle}>Ứng dụng sao chép văn bản</Text>
      <Text style={styles.headerMeta}>
        Bài 3 · Clipboard & Keyboard API · Trần Huỳnh Vũ · CD-CNTT18B33
      </Text>
    </View>
  );
}
