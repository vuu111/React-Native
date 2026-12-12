import React, { useEffect, useRef } from 'react';
import { Animated, Platform, View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/flashcardStyles';

/**
 * Component ResultSummary:
 * Hiệu ứng hoàn thành khi học hết bộ từ (Animated fade + spring scale + slide).
 */
export default function ResultSummary({
  deckTitle,
  totalCards,
  rememberedCount,
  reviewCount,
  onRestart,
  onChooseAnotherDeck,
}) {
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.82)).current;
  const translateYAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 320,
        useNativeDriver: Platform.OS !== 'web',
      }),
      Animated.timing(translateYAnim, {
        toValue: 0,
        duration: 340,
        useNativeDriver: Platform.OS !== 'web',
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 80,
        useNativeDriver: Platform.OS !== 'web',
      }),
    ]).start();
  }, [opacityAnim, scaleAnim, translateYAnim]);

  return (
    <Animated.View
      style={[
        styles.resultCard,
        {
          opacity: opacityAnim,
          transform: [{ translateY: translateYAnim }, { scale: scaleAnim }],
        },
      ]}
    >
      <Text style={styles.resultIcon}>🎉</Text>
      <Text style={styles.resultTitle}>Hoàn thành bộ từ "{deckTitle}"!</Text>
      <Text style={styles.resultSub}>
        Bạn đã học xong toàn bộ {totalCards} thẻ từ vựng. Hãy xem tổng kết bên dưới nhé.
      </Text>

      <View style={styles.resultStatsRow}>
        <View style={styles.resultStatBox}>
          <Text style={[styles.resultStatNum, { color: '#4F46E5' }]}>{totalCards}</Text>
          <Text style={styles.resultStatLabel}>Tổng số thẻ</Text>
        </View>
        <View style={styles.resultStatBox}>
          <Text style={[styles.resultStatNum, { color: '#059669' }]}>{rememberedCount}</Text>
          <Text style={styles.resultStatLabel}>Đã nhớ</Text>
        </View>
        <View style={styles.resultStatBox}>
          <Text style={[styles.resultStatNum, { color: '#D97706' }]}>{reviewCount}</Text>
          <Text style={styles.resultStatLabel}>Cần ôn tập</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.fullBtn} activeOpacity={0.85} onPress={onRestart}>
        <Text style={styles.fullBtnText}>↻ Học lại bộ từ này</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.fullOutlineBtn}
        activeOpacity={0.85}
        onPress={onChooseAnotherDeck}
      >
        <Text style={styles.fullOutlineText}>📚 Chọn bộ từ vựng khác</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}
