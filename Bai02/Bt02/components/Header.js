import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/learningStyles';

export default function Header({ student }) {
  return (
    <View style={styles.headerWrapper}>
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <View style={styles.avatarBox}>
            <Text style={styles.avatarText}>{student.avatarInitials}</Text>
            <View style={styles.onlineDot} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.greetingText}>{student.greeting}</Text>
            <Text style={styles.studentName}>{student.name}</Text>
            <Text style={styles.studentMeta}>
              MSSV: {student.mssv} • Lớp: {student.className}
            </Text>
          </View>
        </View>

        <View style={styles.appBadge}>
          <Text style={styles.appBadgeText}>LearningApp</Text>
        </View>
      </View>
    </View>
  );
}
