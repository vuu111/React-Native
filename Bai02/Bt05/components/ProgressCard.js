import React, { useEffect, useRef } from 'react';
import { Animated, Platform, View, Text } from 'react-native';
import styles from '../styles/animateStyles';

/**
 * Component ProgressCard:
 * Hiển thị thẻ tiến độ mục tiêu học tập / rèn luyện với thanh tiến độ Animated mượt mà
 * và hiệu ứng nảy phóng to nhẹ khi hoàn thành 100%.
 */
export default function ProgressCard({ goal, completedSteps }) {
  const progressRatio = goal.totalSteps > 0 ? completedSteps / goal.totalSteps : 0;
  const percent = Math.round(progressRatio * 100);
  const isCompleted = completedSteps >= goal.totalSteps;

  const progressAnim = useRef(new Animated.Value(progressRatio)).current;
  const cardScaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progressRatio,
      duration: 420,
      useNativeDriver: false,
    }).start();

    if (isCompleted) {
      Animated.sequence([
        Animated.spring(cardScaleAnim, {
          toValue: 1.03,
          friction: 5,
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.spring(cardScaleAnim, {
          toValue: 1,
          friction: 6,
          useNativeDriver: Platform.OS !== 'web',
        }),
      ]).start();
    }
  }, [progressRatio, isCompleted, progressAnim, cardScaleAnim]);

  const widthInterpolate = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const statusText = isCompleted
    ? '✓ ĐÃ HOÀN THÀNH'
    : completedSteps === 0
    ? 'CHƯA BẮT ĐẦU'
    : 'ĐANG THỰC HIỆN';

  return (
    <Animated.View
      style={[
        styles.progressCard,
        isCompleted && styles.progressCardCompleted,
        { transform: [{ scale: cardScaleAnim }] },
      ]}
    >
      <View style={styles.cardHeaderRow}>
        <View style={styles.categoryPill}>
          <Text style={styles.categoryText}>{goal.category}</Text>
        </View>
        <View style={[styles.statusBadge, isCompleted && styles.statusBadgeDone]}>
          <Text style={[styles.statusBadgeText, isCompleted && styles.statusBadgeTextDone]}>
            {statusText}
          </Text>
        </View>
      </View>

      <View style={styles.goalTitleRow}>
        <View style={styles.goalIconBox}>
          <Text style={styles.goalIconText}>{goal.icon}</Text>
        </View>
        <Text style={styles.goalTitle}>{goal.title}</Text>
      </View>

      <Text style={styles.goalDesc}>{goal.description}</Text>

      <View style={styles.percentRow}>
        <Text style={styles.percentBig}>{percent}%</Text>
        <Text style={styles.stepCounter}>
          {completedSteps}/{goal.totalSteps} {goal.unit}
        </Text>
      </View>

      <View style={styles.trackBar}>
        <Animated.View style={[styles.fillBar, { width: widthInterpolate }]} />
      </View>

      <View style={styles.stepDotsRow}>
        {Array.from({ length: goal.totalSteps }).map((_, index) => (
          <View
            key={index}
            style={[styles.stepDot, index < completedSteps && styles.stepDotActive]}
          />
        ))}
      </View>
    </Animated.View>
  );
}
