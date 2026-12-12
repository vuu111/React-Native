import React, { useRef } from 'react';
import { Animated, Platform, TouchableOpacity, Text } from 'react-native';
import styles from '../styles/animateStyles';

/**
 * Component ActionButton:
 * Nút bắt đầu / hoàn thành bước tiếp theo với hiệu ứng phóng to - thu nhỏ đàn hồi (Animated.spring).
 */
export default function ActionButton({ label, isCompleted, onPress }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const animateTo = (value) => {
    Animated.spring(scaleAnim, {
      toValue: value,
      friction: 5,
      tension: 120,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  };

  const handlePress = () => {
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 1.05,
        friction: 4,
        useNativeDriver: Platform.OS !== 'web',
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        useNativeDriver: Platform.OS !== 'web',
      }),
    ]).start();
    onPress?.();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        style={[styles.actionBtn, isCompleted && styles.actionBtnDone]}
        activeOpacity={0.9}
        onPressIn={() => animateTo(0.95)}
        onPressOut={() => animateTo(1)}
        onPress={handlePress}
      >
        <Text style={styles.actionBtnText}>{label}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}
