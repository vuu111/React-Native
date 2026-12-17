import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/clipboardStyles';

const STATUS_STYLE = {
  info: styles.statusInfo,
  success: styles.statusSuccess,
  warn: styles.statusWarn,
  error: styles.statusError,
};

/**
 * ClipboardControls — Bộ 3 nút Sao chép, Dán, Xóa và thanh trạng thái phản hồi
 */
export default function ClipboardControls({
  onCopy,
  onPaste,
  onClear,
  statusBanner,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>Thao tác Clipboard</Text>
      </View>

      <View style={styles.controlsRow}>
        <TouchableOpacity
          style={[styles.actionBtn, styles.copyBtn]}
          activeOpacity={0.85}
          onPress={onCopy}
        >
          <Text style={styles.btnIcon}>✓</Text>
          <Text style={styles.btnLabel}>Sao chép</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, styles.pasteBtn]}
          activeOpacity={0.85}
          onPress={onPaste}
        >
          <Text style={styles.btnIcon}>↓</Text>
          <Text style={styles.btnLabel}>Dán</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, styles.clearBtn]}
          activeOpacity={0.85}
          onPress={onClear}
        >
          <Text style={styles.btnIcon}>✕</Text>
          <Text style={styles.btnLabel}>Xóa</Text>
        </TouchableOpacity>
      </View>

      {statusBanner ? (
        <View
          style={[
            styles.statusBanner,
            STATUS_STYLE[statusBanner.type] || styles.statusInfo,
          ]}
        >
          <Text style={styles.statusText}>{statusBanner.text}</Text>
        </View>
      ) : null}
    </View>
  );
}
