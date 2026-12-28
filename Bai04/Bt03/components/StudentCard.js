import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { getScoreRank } from '../utils/validators';
import styles from '../styles/studentStyles';

/**
 * StudentCard — Thẻ hiển thị từng sinh viên trong FlatList
 */
export default function StudentCard({ student, onEdit, onDelete }) {
  const rank = getScoreRank(student.score);

  return (
    <View style={[styles.studentCard, { borderLeftColor: rank.color }]}>
      <View style={styles.studentTopRow}>
        <View style={styles.badgeGroup}>
          <View style={styles.codeBadge}>
            <Text style={styles.codeBadgeText}>{student.code}</Text>
          </View>
          <View style={styles.classPill}>
            <Text style={styles.classPillText}>{student.class_name}</Text>
          </View>
        </View>

        <View style={[styles.scoreBadge, { backgroundColor: rank.bg }]}>
          <Text style={[styles.scoreBadgeText, { color: rank.color }]}>
            {Number(student.score).toFixed(2)} đ
          </Text>
        </View>
      </View>

      <Text style={styles.studentName}>{student.fullname}</Text>
      <Text style={styles.studentInfo}>Email: {student.email}</Text>
      <Text style={styles.studentInfo}>SĐT: {student.phone}</Text>

      <View style={styles.studentFooter}>
        <Text style={[styles.rankText, { color: rank.color }]}>
          Xếp loại: {rank.label}
        </Text>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.miniEditBtn}
            onPress={() => onEdit(student)}
            activeOpacity={0.85}
          >
            <Text style={styles.miniBtnText}>Sửa</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.miniDelBtn}
            onPress={() => onDelete(student)}
            activeOpacity={0.85}
          >
            <Text style={styles.miniBtnText}>Xóa</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
