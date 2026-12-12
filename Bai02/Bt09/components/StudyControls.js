import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import styles from '../styles/flashcardStyles';

/**
 * Component StudyControls: Nút "Đã nhớ", "Cần ôn tập", "Quay lại" và "Tiếp theo"
 */
export default function StudyControls({
  canGoBack,
  isLastCard,
  currentStatus,
  onMarkRemembered,
  onMarkReview,
  onPrev,
  onNext,
}) {
  return (
    <View style={styles.controlsWrap}>
      <View style={styles.markRow}>
        <TouchableOpacity
          style={[styles.rememberBtn, currentStatus === 'remembered' && styles.markBtnActive]}
          activeOpacity={0.85}
          onPress={onMarkRemembered}
        >
          <Text style={styles.markBtnText}>✓ Đã nhớ</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.reviewBtn, currentStatus === 'review' && styles.markBtnActive]}
          activeOpacity={0.85}
          onPress={onMarkReview}
        >
          <Text style={styles.markBtnText}>↻ Cần ôn tập</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.navRow}>
        <TouchableOpacity
          style={[styles.navBtn, !canGoBack && styles.navBtnDisabled]}
          disabled={!canGoBack}
          activeOpacity={0.85}
          onPress={onPrev}
        >
          <Text style={styles.navBtnText}>← Quay lại</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navBtn, styles.navBtnPrimary]}
          activeOpacity={0.85}
          onPress={onNext}
        >
          <Text style={[styles.navBtnText, styles.navBtnPrimaryText]}>
            {isLastCard ? 'Hoàn thành ✓' : 'Tiếp theo →'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
