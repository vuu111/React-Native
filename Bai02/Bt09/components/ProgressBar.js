import React, { useEffect, useRef } from 'react';
import { Animated, View, Text } from 'react-native';
import styles from '../styles/flashcardStyles';

/**
 * Component ProgressBar: Hiển thị tiến độ học (VD: 3/10 thẻ) cùng thanh tiến độ Animated
 */
export default function ProgressBar({ currentIndex, total, rememberedCount, reviewCount }) {
  const currentStep = total > 0 ? currentIndex + 1 : 0;
  const ratio = total > 0 ? currentStep / total : 0;
  const barAnim = useRef(new Animated.Value(ratio)).current;

  useEffect(() => {
    Animated.timing(barAnim, {
      toValue: ratio,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [ratio, barAnim]);

  const widthInterpolate = barAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.progressWrap}>
      <View style={styles.progressHeader}>
        <Text style={styles.progressLabel}>Tiến độ học bộ từ</Text>
        <Text style={styles.progressCount}>
          {currentStep}/{total} thẻ
        </Text>
      </View>

      <View style={styles.progressTrack}>
        <Animated.View style={[styles.progressFill, { width: widthInterpolate }]} />
      </View>

      <View style={styles.statusStatsRow}>
        <Text style={styles.rememberedCount}>✓ Đã nhớ: {rememberedCount}</Text>
        <Text style={styles.reviewCount}>↻ Cần ôn tập: {reviewCount}</Text>
      </View>
    </View>
  );
}
