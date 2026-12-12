import React, { useEffect, useRef, useState } from 'react';
import { Animated, Platform, TouchableWithoutFeedback, View, Text } from 'react-native';
import styles from '../styles/flashcardStyles';

/**
 * Component Flashcard:
 * Thẻ từ vựng 2 mặt (Tiếng Anh <-> Tiếng Việt) với hiệu ứng lật Animated 3D rotateY.
 */
export default function Flashcard({ card }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const flipAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    setIsFlipped(false);
    flipAnim.setValue(0);
  }, [card?.id, flipAnim]);

  const handleFlip = () => {
    const nextFlipped = !isFlipped;
    setIsFlipped(nextFlipped);
    Animated.spring(flipAnim, {
      toValue: nextFlipped ? 180 : 0,
      friction: 7,
      tension: 45,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  };

  const frontRotateY = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });
  const backRotateY = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });
  const frontOpacity = flipAnim.interpolate({
    inputRange: [0, 89, 90, 180],
    outputRange: [1, 1, 0, 0],
  });
  const backOpacity = flipAnim.interpolate({
    inputRange: [0, 89, 90, 180],
    outputRange: [0, 0, 1, 1],
  });

  return (
    <TouchableWithoutFeedback onPress={handleFlip}>
      <View style={styles.flashcardContainer}>
        {/* Mặt trước: Tiếng Anh */}
        <Animated.View
          style={[
            styles.cardFace,
            styles.cardFront,
            { opacity: frontOpacity, transform: [{ perspective: 1000 }, { rotateY: frontRotateY }] },
          ]}
        >
          <View style={styles.sideBadge}>
            <Text style={styles.sideBadgeText}>MẶT TRƯỚC · ENGLISH</Text>
          </View>
          <Text style={styles.wordEn}>{card.en}</Text>
          <Text style={styles.phonetic}>{card.phonetic}</Text>
          <Text style={styles.tapHint}>👆 Nhấn vào thẻ để lật xem nghĩa</Text>
        </Animated.View>

        {/* Mặt sau: Nghĩa Tiếng Việt */}
        <Animated.View
          style={[
            styles.cardFace,
            styles.cardBack,
            { opacity: backOpacity, transform: [{ perspective: 1000 }, { rotateY: backRotateY }] },
          ]}
        >
          <View style={[styles.sideBadge, styles.sideBadgeBack]}>
            <Text style={[styles.sideBadgeText, styles.sideBadgeBackText]}>
              MẶT SAU · TIẾNG VIỆT
            </Text>
          </View>
          <Text style={styles.wordVi}>{card.vi}</Text>
          <Text style={styles.exampleText}>Ví dụ: "{card.example}"</Text>
          <Text style={[styles.tapHint, { color: '#94A3B8' }]}>
            👆 Nhấn lại để quay về từ tiếng Anh
          </Text>
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
}
