import React, { useEffect, useRef } from 'react';
import { Animated, Platform, View, Text } from 'react-native';
import styles from '../styles/animateStyles';

/**
 * Component AnimatedMessage:
 * Xuất hiện (opacity), di chuyển trượt lên (translateY) và phóng to đàn hồi (scale)
 * mỗi khi nhấn nút Bắt đầu hoặc Hoàn thành mục tiêu.
 */
export default function AnimatedMessage({ visible, isCompleted, title, message, triggerKey }) {
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(28)).current;
  const scaleAnim = useRef(new Animated.Value(0.84)).current;

  useEffect(() => {
    if (!visible) {
      opacityAnim.setValue(0);
      translateYAnim.setValue(28);
      scaleAnim.setValue(0.84);
      return;
    }

    opacityAnim.setValue(0);
    translateYAnim.setValue(28);
    scaleAnim.setValue(0.84);

    Animated.parallel([
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 280,
        useNativeDriver: Platform.OS !== 'web',
      }),
      Animated.timing(translateYAnim, {
        toValue: 0,
        duration: 320,
        useNativeDriver: Platform.OS !== 'web',
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 90,
        useNativeDriver: Platform.OS !== 'web',
      }),
    ]).start();
  }, [visible, triggerKey, opacityAnim, translateYAnim, scaleAnim]);

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.messageBox,
        isCompleted && styles.messageBoxDone,
        {
          opacity: opacityAnim,
          transform: [{ translateY: translateYAnim }, { scale: scaleAnim }],
        },
      ]}
    >
      <View style={styles.messageBadge}>
        <Text style={styles.messageBadgeText}>{isCompleted ? '🏆' : '🚀'}</Text>
      </View>

      <View style={styles.messageContent}>
        <Text style={styles.messageTitle}>{title}</Text>
        <Text style={styles.messageBody}>{message}</Text>
      </View>
    </Animated.View>
  );
}
