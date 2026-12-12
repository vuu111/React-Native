import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/scheduleStyles';
import { STUDENT_INFO } from '../data/scheduleData';

export default function Header({ totalClasses }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <View>
          <View style={styles.brandRow}>
            <Text style={styles.appTitle}>ScheduleApp</Text>
            <View style={styles.appPill}>
              <Text style={styles.appPillText}>LỊCH HỌC</Text>
            </View>
          </View>
          <Text style={styles.studentText}>
            Sinh viên: {STUDENT_INFO.name} · {STUDENT_INFO.mssv}
          </Text>
        </View>

        <View style={styles.summaryBadge}>
          <Text style={styles.summaryBadgeText}>{totalClasses} môn/tuần</Text>
        </View>
      </View>
    </View>
  );
}
