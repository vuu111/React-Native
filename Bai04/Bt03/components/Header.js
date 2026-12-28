import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/studentStyles';

/**
 * Header — Thanh tiêu đề StudentApp + tổng quan nhanh số lớp, số SV, điểm TB toàn trường
 */
export default function Header({ overallStats, dbEngine }) {
  const avgDisplay =
    overallStats.avgScore !== null ? overallStats.avgScore.toFixed(2) : '--';

  return (
    <View style={styles.header}>
      <View style={styles.headerTopRow}>
        <View style={styles.brandRow}>
          <Text style={styles.appTitle}>StudentApp</Text>
          <View style={styles.appBadge}>
            <Text style={styles.appBadgeText}>SQLITE</Text>
          </View>
        </View>

        <View style={styles.dbPill}>
          <Text style={styles.dbPillText}>
            {dbEngine === 'web-localStorage' ? 'Web Preview' : 'student_app.db'}
          </Text>
        </View>
      </View>

      <Text style={styles.headerSub}>Quản lý lớp học & sinh viên (1–N)</Text>
      <Text style={styles.headerMeta}>
        Bài 4 · expo-sqlite · Trần Huỳnh Vũ · CD-CNTT18B33
      </Text>

      <View style={styles.summaryRow}>
        <View style={styles.summaryBox}>
          <Text style={styles.summaryValue}>{overallStats.totalClasses}</Text>
          <Text style={styles.summaryLabel}>Lớp học</Text>
        </View>
        <View style={styles.summaryBox}>
          <Text style={styles.summaryValue}>{overallStats.totalStudents}</Text>
          <Text style={styles.summaryLabel}>Sinh viên</Text>
        </View>
        <View style={styles.summaryBox}>
          <Text style={styles.summaryValue}>{avgDisplay}</Text>
          <Text style={styles.summaryLabel}>Điểm TB chung</Text>
        </View>
      </View>
    </View>
  );
}
