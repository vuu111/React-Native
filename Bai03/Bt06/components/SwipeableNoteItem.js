import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Animated, PanResponder } from 'react-native';
import styles from '../styles/noteStyles';

/**
 * SwipeableNoteItem — Hỗ trợ PanResponder:
 * - Vuốt sang phải: Đánh dấu ghi chú quan trọng
 * - Vuốt sang trái: Yêu cầu xác nhận xóa
 */
export default function SwipeableNoteItem({
  note,
  onEdit,
  onCopy,
  onToggleImportant,
  onRequestDelete,
}) {
  const panX = useRef(new Animated.Value(0)).current;
  const noteRef = useRef(note);
  const toggleRef = useRef(onToggleImportant);
  const deleteRef = useRef(onRequestDelete);

  useEffect(() => {
    noteRef.current = note;
    toggleRef.current = onToggleImportant;
    deleteRef.current = onRequestDelete;
  }, [note, onToggleImportant, onRequestDelete]);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 12 && Math.abs(gesture.dx) > Math.abs(gesture.dy) * 1.2,
      onPanResponderMove: (_, gesture) => {
        const clamped = Math.max(-130, Math.min(130, gesture.dx));
        panX.setValue(clamped);
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx <= -70) {
          deleteRef.current?.(noteRef.current);
        } else if (gesture.dx >= 70) {
          toggleRef.current?.(noteRef.current.id);
        }
        Animated.spring(panX, {
          toValue: 0,
          useNativeDriver: true,
          bounciness: 8,
        }).start();
      },
      onPanResponderTerminate: () => {
        Animated.spring(panX, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
      },
    })
  ).current;

  return (
    <View style={styles.swipeContainer}>
      <View style={styles.swipeBgRow}>
        <View style={styles.swipeLeftBg}>
          <Text style={styles.swipeBgText}>★ Quan trọng</Text>
        </View>
        <View style={styles.swipeRightBg}>
          <Text style={styles.swipeBgText}>✕ Xóa</Text>
        </View>
      </View>

      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.noteCard,
          note.important && styles.noteCardImportant,
          { transform: [{ translateX: panX }] },
        ]}
      >
        <View style={styles.noteTopRow}>
          <View style={styles.noteBadges}>
            <View style={styles.catPill}>
              <Text style={styles.catPillText}>{note.category}</Text>
            </View>
            {note.important ? (
              <View style={styles.starBadge}>
                <Text style={styles.starBadgeText}>★ Quan trọng</Text>
              </View>
            ) : null}
          </View>
          <Text style={styles.noteTime}>{note.updatedAt}</Text>
        </View>

        <Text style={styles.noteTitle}>{note.title}</Text>
        <Text style={styles.noteContent}>{note.content}</Text>

        <View style={styles.noteActionsRow}>
          <TouchableOpacity
            style={styles.miniBtn}
            onPress={() => onEdit(note)}
            activeOpacity={0.8}
          >
            <Text style={styles.miniBtnText}>✎ Sửa</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.miniBtn, styles.miniBtnCopy]}
            onPress={() => onCopy(note)}
            activeOpacity={0.8}
          >
            <Text style={styles.miniBtnText}>✓ Sao chép</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.miniBtn, styles.miniBtnStar]}
            onPress={() => onToggleImportant(note.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.miniBtnText}>
              {note.important ? '★ Bỏ ghim' : '☆ Quan trọng'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.miniBtn, styles.miniBtnDel]}
            onPress={() => onRequestDelete(note)}
            activeOpacity={0.8}
          >
            <Text style={styles.miniBtnText}>✕ Xóa</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}
