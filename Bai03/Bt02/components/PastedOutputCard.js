import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/clipboardStyles';

/**
 * PastedOutputCard — Hiển thị nội dung được dán từ Clipboard
 */
export default function PastedOutputCard({ pastedText, pastedTime }) {
  const hasPasted = Boolean(pastedText);

  return (
    <View style={styles.outputCard}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>Nội dung dán từ Clipboard</Text>
        <View style={styles.pastedPill}>
          <Text style={styles.pastedPillText}>
            {hasPasted ? `${pastedText.length} ký tự` : 'Trống'}
          </Text>
        </View>
      </View>

      <View style={[styles.pastedBox, !hasPasted && styles.pastedBoxEmpty]}>
        {hasPasted ? (
          <>
            <Text style={styles.pastedText}>{pastedText}</Text>
            <View style={styles.pastedMetaRow}>
              <Text style={styles.pastedMetaText}>Nguồn: Clipboard hệ thống</Text>
              <Text style={styles.pastedMetaText}>Lúc {pastedTime}</Text>
            </View>
          </>
        ) : (
          <Text style={styles.pastedPlaceholder}>
            Chưa có nội dung được dán. Nhấn "Sao chép" ở trên rồi nhấn "Dán" để hiển thị nội dung từ Clipboard.
          </Text>
        )}
      </View>
    </View>
  );
}
