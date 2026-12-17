import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { NOTEBOOK_CATEGORIES } from '../data/sampleNotes';
import styles from '../styles/notebookStyles';

/**
 * CategoryStatsCard — Thống kê số lượng ghi chú theo từng danh mục + Sao lưu / Khôi phục / Xóa tệp
 */
export default function CategoryStatsCard({
  notes,
  onBackup,
  onRestore,
  onWipeAll,
}) {
  const counts = NOTEBOOK_CATEGORIES.reduce((acc, cat) => {
    acc[cat] = notes.filter((n) => n.category === cat).length;
    return acc;
  }, {});

  return (
    <View style={styles.card}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>Thống kê danh mục & Sao lưu</Text>
        <View style={styles.totalPill}>
          <Text style={styles.totalPillText}>Tổng: {notes.length} ghi chú</Text>
        </View>
      </View>

      <View style={styles.statsGrid}>
        {NOTEBOOK_CATEGORIES.map((cat) => (
          <View key={cat} style={styles.statChip}>
            <Text style={styles.statName}>{cat}</Text>
            <Text style={styles.statCount}>{counts[cat]}</Text>
          </View>
        ))}
      </View>

      <View style={styles.backupBtnRow}>
        <TouchableOpacity
          style={[styles.sysBtn, styles.btnBackup]}
          onPress={onBackup}
          activeOpacity={0.85}
        >
          <Text style={styles.sysBtnText}>⇪ Sao lưu tệp</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.sysBtn, styles.btnRestore]}
          onPress={onRestore}
          activeOpacity={0.85}
        >
          <Text style={styles.sysBtnText}>↺ Khôi phục</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.sysBtn, styles.btnWipe]}
          onPress={onWipeAll}
          activeOpacity={0.85}
        >
          <Text style={styles.sysBtnText}>✕ Xóa tệp</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
