import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/scheduleStyles';

export default function ScheduleCard({ item }) {
  return (
    <View style={[styles.scheduleCard, { borderLeftColor: item.color }]}>
      <View style={styles.cardTopRow}>
        <View style={[styles.codePill, { backgroundColor: item.bgLight }]}>
          <Text style={[styles.codeText, { color: item.color }]}>{item.code}</Text>
        </View>
        <View style={styles.typePill}>
          <Text style={styles.typeText}>{item.type}</Text>
        </View>
      </View>

      <Text style={styles.subjectName}>{item.subject}</Text>

      <View style={styles.metaGrid}>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>⏰ Giờ học</Text>
          <Text style={[styles.metaValue, { color: item.color }]}>{item.time}</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>🏫 Phòng học</Text>
          <Text style={styles.metaValue}>{item.room}</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>👨‍🏫 Giảng viên</Text>
          <Text style={styles.metaValue}>{item.lecturer}</Text>
        </View>
      </View>
    </View>
  );
}
