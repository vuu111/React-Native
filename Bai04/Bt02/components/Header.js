import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/notebookStyles';

/**
 * Header — Thanh tiêu đề NotebookApp (My Notebook)
 */
export default function Header({ totalNotes }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerTopRow}>
        <View style={styles.brandRow}>
          <Text style={styles.appTitle}>NotebookApp</Text>
          <View style={styles.appBadge}>
            <Text style={styles.appBadgeText}>FILE SYSTEM</Text>
          </View>
        </View>

        <View style={styles.filePill}>
          <Text style={styles.filePillText}>notes.json · {totalNotes}</Text>
        </View>
      </View>

      <Text style={styles.headerSub}>Sổ tay cá nhân (My Notebook)</Text>
      <Text style={styles.headerMeta}>
        Bài 4 · expo-file-system · Trần Huỳnh Vũ · CD-CNTT18B33
      </Text>
    </View>
  );
}
