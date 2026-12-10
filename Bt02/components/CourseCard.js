import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import styles from '../styles/learningStyles';

export default function CourseCard({ course, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.courseCard, { borderLeftColor: course.accentColor }]}
      activeOpacity={0.85}
      onPress={() => onPress && onPress(course)}
    >
      <View style={styles.courseTopRow}>
        <View
          style={[
            styles.courseCodeBadge,
            { backgroundColor: course.accentColor + '20' },
          ]}
        >
          <Text style={[styles.courseCodeText, { color: course.accentColor }]}>
            {course.id} • {course.credits} TC
          </Text>
        </View>
        <View style={styles.courseStatusPill}>
          <Text style={[styles.courseStatusText, { color: course.accentColor }]}>
            {course.status}
          </Text>
        </View>
      </View>

      <Text style={styles.courseTitle}>{course.title}</Text>
      <Text style={styles.courseMeta}>
        {course.instructor} • {course.schedule}
      </Text>

      <View style={styles.progressWrap}>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${course.progress}%`,
                backgroundColor: course.accentColor,
              },
            ]}
          />
        </View>
        <Text style={styles.progressLabel}>{course.progress}%</Text>
      </View>
    </TouchableOpacity>
  );
}
